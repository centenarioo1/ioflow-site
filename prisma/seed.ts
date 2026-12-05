// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import { products as catalogoEstatico } from '../lib/products';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando sincronização e seed do banco de dados (Supabase)...');

  for (const prod of catalogoEstatico) {
    console.log(`📦 Processando produto: ${prod.nome} (${prod.id})`);

    // Se o produto mudou de ID na Shopee (ex: Chips de Coco), remove o registro antigo com mesmo slug
    const existentePorSlug = await prisma.product.findUnique({
      where: { slug: prod.slug },
      select: { id: true },
    });

    if (existentePorSlug && existentePorSlug.id !== prod.id) {
      console.log(`🔄 Substituindo ID antigo (${existentePorSlug.id}) -> novo (${prod.id}) para slug "${prod.slug}"`);
      await prisma.product.delete({ where: { id: existentePorSlug.id } });
    }

    const produtoDb = await prisma.product.upsert({
      where: { id: prod.id },
      update: {
        name: prod.nome,
        slug: prod.slug,
        category: prod.category,
        description: prod.description,
        features: prod.features,
        images: prod.images,
        ativo: prod.estoque > 0,
      },
      create: {
        id: prod.id,
        name: prod.nome,
        slug: prod.slug,
        category: prod.category,
        description: prod.description,
        features: prod.features,
        images: prod.images,
        ativo: prod.estoque > 0,
      },
    });

    for (const variant of prod.variants) {
      await prisma.productVariant.upsert({
        where: { id: variant.id },
        update: {
          productId: produtoDb.id,
          size: variant.size,
          price: variant.price,
          originalPrice: variant.originalPrice,
          stock: variant.stock,
          ativo: variant.stock > 0,
          weight: variant.weight,
          height: variant.dimensions.height,
          width: variant.dimensions.width,
          length: variant.dimensions.length,
        },
        create: {
          id: variant.id,
          productId: produtoDb.id,
          size: variant.size,
          price: variant.price,
          originalPrice: variant.originalPrice,
          stock: variant.stock,
          ativo: variant.stock > 0,
          weight: variant.weight,
          height: variant.dimensions.height,
          width: variant.dimensions.width,
          length: variant.dimensions.length,
        },
      });
    }

    // Remove variantes antigas desse produto que mudaram de ID na Shopee (ex: Perlita e Fibra de Coco 10L/20L)
    const idsValidos = prod.variants.map((v) => v.id);
    await prisma.productVariant.deleteMany({
      where: {
        productId: produtoDb.id,
        id: { notIn: idsValidos },
      },
    });
  }

  console.log(`✅ Seed finalizado com sucesso! ${catalogoEstatico.length} produtos oficiais sincronizados no Supabase.`);
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
