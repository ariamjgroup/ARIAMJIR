import { prisma } from "@/lib/prisma";

export async function getProducts() {
  return prisma.product.findMany({
    include: {
      brand: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getProduct(id: string) {
  return prisma.product.findUnique({
    where: { id },
    include: {
      brand: true,
    },
  });
}

export async function createProduct(data: {
  title: string;
  slug: string;
  description?: string;
  categoryId?: string;
  brandId?: string;
  price?: number;
  stock?: number;
  image?: string;
  featured?: boolean;
  active?: boolean;
}) {
  return prisma.product.create({
    data: {
      title: data.title,
      slug: data.slug,
      description: data.description,
      categoryId: data.categoryId ?? null,

      brandId: data.brandId ?? null,

      price: data.price ?? null,
      stock: data.stock ?? 0,

      image: data.image,

      featured: data.featured ?? false,
      active: data.active ?? true,
    },
  });
}

export async function updateProduct(
  id: string,
  data: {
    title: string;
    slug: string;
    description?: string;
    categoryId?: string;
    brandId?: string;
    price?: number;
    stock?: number;
    image?: string;
    featured?: boolean;
    active?: boolean;
  }
) {
  return prisma.product.update({
    where: { id },
    data: {
      title: data.title,
      slug: data.slug,
      description: data.description,
      categoryId: data.categoryId ?? null,

      brandId: data.brandId ?? null,

      price: data.price ?? null,

      stock: data.stock,

      image: data.image,

      featured: data.featured,
      active: data.active,
    },
  });
}

export async function deleteProduct(id: string) {
  return prisma.product.delete({
    where: { id },
  });
}