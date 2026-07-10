import { NextRequest, NextResponse } from "next/server";
import {
  getCategory,
  updateCategory,
  deleteCategory,
} from "@/lib/category";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  req: NextRequest,
  { params }: Context
) {
  const { id } = await params;

  const category = await getCategory(id);

  return NextResponse.json(category);
}

export async function PUT(
  req: NextRequest,
  { params }: Context
) {
  const { id } = await params;

  const body = await req.json();

  const category = await updateCategory(id, {
    name: body.name,
    slug: body.slug,
    description: body.description,
    icon: body.icon,
    sortOrder: Number(body.sortOrder ?? 0),
    active: body.active,
  });

  return NextResponse.json(category);
}

export async function DELETE(
  req: NextRequest,
  { params }: Context
) {
  const { id } = await params;

  await deleteCategory(id);

  return NextResponse.json({
    success: true,
  });
}