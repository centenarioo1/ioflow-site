// app/api/admin/products/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUsuarioLogado } from '@/lib/auth';

export const dynamic = 'force-dynamic';

async function verificarAdmin() {
  const user = await getUsuarioLogado();
  if (!user) {
    return NextResponse.json({ error: 'Não autorizado. Faça login primeiro.' }, { status: 401 });
  }
  const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const isAdmin = user.role === 'ADMIN' || (adminEmail && user.email?.toLowerCase() === adminEmail);
  if (!isAdmin) {
    return NextResponse.json({ error: 'Acesso negado. Rota restrita ao administrador.' }, { status: 403 });
  }
  return null;
}

// GET: Lista produtos direto do Supabase
// - Vitrine pública: retorna apenas produtos e variações com ativo = true
// - Painel Admin (?includeInactive=true): exige admin e retorna ativos + pausados
export async function GET(req: NextRequest) {
  try {
    const includeInactive = req.nextUrl.searchParams.get('includeInactive') === 'true';

    if (includeInactive) {
      const authErro = await verificarAdmin();
      if (authErro) return authErro;
    }

    const dbProducts = await prisma.product.findMany({
      where: includeInactive ? undefined : { ativo: true },
      include: {
        variants: includeInactive ? true : { where: { ativo: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    const formattedProducts = dbProducts
      .filter((p) => includeInactive || p.variants.length > 0)
      .map((p) => {
        const sortedVariants = [...p.variants].sort((a, b) => {
          const wA = Number(a.weight || 0);
          const wB = Number(b.weight || 0);
          if (wA > 0 && wB > 0 && wA !== wB) return wA - wB;
          return a.price - b.price;
        });

        return {
          id: p.id,
          name: p.name,
          slug: p.slug,
          category: p.category,
          description: p.description,
          features: p.features,
          images: p.images,
          ativo: p.ativo,
          variants: sortedVariants.map((v) => ({
            id: v.id,
            size: v.size,
            price: v.price,
            originalPrice: v.originalPrice,
            stock: v.stock,
            weight: v.weight,
            ativo: v.ativo,
            dimensions: { height: v.height, width: v.width, length: v.length },
          })),
        };
      });

    return NextResponse.json({ ok: true, products: formattedProducts });
  } catch (error: any) {
    console.error('Erro ao buscar produtos:', error);
    return NextResponse.json({ error: 'Erro de conexão com o banco de dados.' }, { status: 500 });
  }
}

// POST: Cadastra um novo produto no Supabase (Admin)
export async function POST(request: Request) {
  try {
    const authErro = await verificarAdmin();
    if (authErro) return authErro;

    const body = await request.json();
    const { id, name, slug, category, description, features, images, variants } = body;

    if (!name || !slug || !variants || !Array.isArray(variants) || variants.length === 0) {
      return NextResponse.json({ error: 'Preencha todos os campos obrigatórios.' }, { status: 400 });
    }

    const cleanProdId = id && String(id).trim() ? String(id).trim() : undefined;

    const createdProduct = await prisma.product.create({
      data: {
        ...(cleanProdId ? { id: cleanProdId } : {}),
        name: String(name).trim(),
        slug: String(slug).trim().toLowerCase(),
        category: category ? String(category) : 'substratos',
        description: description ? String(description) : '',
        features: Array.isArray(features) ? features.map(String) : [],
        images: Array.isArray(images) && images.length > 0 ? images.map(String) : ['/images/products/substrato-rico.jpg'],
        ativo: true,
        variants: {
          create: variants.map((v: any) => {
            const cleanVarId = v.id && String(v.id).trim() ? String(v.id).trim() : undefined;
            return {
              ...(cleanVarId ? { id: cleanVarId } : {}),
              size: String(v.size),
            price: Math.max(0, Number(v.price)),
            originalPrice: Math.max(0, Number(v.originalPrice ?? v.price)),
            stock: Math.max(0, Math.floor(Number(v.stock || 0))),
            weight: Math.max(0, Number(v.weight || 0)),
            height: Number(v.dimensions?.height || v.height || 10),
            width: Number(v.dimensions?.width || v.width || 20),
            length: Number(v.dimensions?.length || v.length || 30),
            ativo: true,
            };
          }),
        },
      },
      include: { variants: true },
    });

    createdProduct.variants.sort((a, b) =>
      Number(a.weight || 0) > 0 && Number(b.weight || 0) > 0 && Number(a.weight) !== Number(b.weight)
        ? Number(a.weight) - Number(b.weight)
        : a.price - b.price
    );

    return NextResponse.json({ ok: true, product: createdProduct });
  } catch (error: any) {
    console.error('Erro ao cadastrar produto:', error);
    return NextResponse.json({ error: error.message || 'Erro ao cadastrar produto no banco.' }, { status: 500 });
  }
}

// DELETE: Exclui um produto completo ou apenas uma variação (Admin)
export async function DELETE(request: Request) {
  try {
    const authErro = await verificarAdmin();
    if (authErro) return authErro;

    const { productId, variantId } = await request.json();

    if (!productId) {
      return NextResponse.json({ error: 'ID do produto é obrigatório.' }, { status: 400 });
    }

    if (variantId) {
      await prisma.productVariant.delete({
        where: { id: String(variantId) },
      });
      return NextResponse.json({ ok: true, message: 'Variação removida com sucesso do Supabase.' });
    }

    await prisma.product.delete({
      where: { id: String(productId) },
    });

    return NextResponse.json({ ok: true, message: 'Produto removido com sucesso do Supabase.' });
  } catch (error: any) {
    console.error('Erro ao excluir no Supabase:', error);
    return NextResponse.json({ error: 'Erro ao excluir item do banco de dados.' }, { status: 500 });
  }
}

// PATCH: Adiciona variação, alterna status ativo/pausado ou atualiza estoque (Admin)
export async function PATCH(request: Request) {
  try {
    const authErro = await verificarAdmin();
    if (authErro) return authErro;

    const body = await request.json();
    const { productId, variantId, action, variant, ativo, stock } = body;

    if (!productId) {
      return NextResponse.json({ error: 'productId é obrigatório.' }, { status: 400 });
    }

    if (action === 'toggle_active') {
      const novoAtivo = Boolean(ativo);
      if (variantId) {
        const updatedVar = await prisma.productVariant.update({
          where: { id: String(variantId) },
          data: { ativo: novoAtivo },
        });
        return NextResponse.json({ ok: true, variant: updatedVar });
      }
      const updatedProd = await prisma.product.update({
        where: { id: String(productId) },
        data: { ativo: novoAtivo },
      });
      return NextResponse.json({ ok: true, product: updatedProd });
    }

    if (action === 'update_stock' && variantId) {
      const novoEstoque = Math.max(0, Math.floor(Number(stock || 0)));
      const updatedVar = await prisma.productVariant.update({
        where: { id: String(variantId) },
        data: { stock: novoEstoque },
      });
      return NextResponse.json({ ok: true, variant: updatedVar });
    }

    if (action === 'add_variant' && variant) {
      const cleanVarId = variant.id && String(variant.id).trim() ? String(variant.id).trim() : undefined;
      const createdVariant = await prisma.productVariant.create({
        data: {
          ...(cleanVarId ? { id: cleanVarId } : {}),
          productId: String(productId),
          size: String(variant.size),
          price: Math.max(0, Number(variant.price)),
          originalPrice: Math.max(0, Number(variant.originalPrice ?? variant.price)),
          stock: Math.max(0, Math.floor(Number(variant.stock || 0))),
          weight: Math.max(0, Number(variant.weight || 0)),
          height: Number(variant.dimensions?.height || variant.height || 10),
          width: Number(variant.dimensions?.width || variant.width || 20),
          length: Number(variant.dimensions?.length || variant.length || 30),
          ativo: true,
        },
      });
      return NextResponse.json({ ok: true, variant: createdVariant });
    }

    return NextResponse.json({ error: 'Ação ou parâmetros inválidos.' }, { status: 400 });
  } catch (error: any) {
    console.error('Erro no PATCH /api/admin/products:', error);
    return NextResponse.json({ error: 'Erro ao atualizar produto no Supabase.' }, { status: 500 });
  }
}
