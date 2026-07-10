import { NextRequest, NextResponse } from "next/server";
import {
  getCategories,
  createCategory,
} from "@/lib/category";

export async function GET() {
  const categories = await getCategories();
  return NextResponse.json(categories);
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  const category = await createCategory({
    name: body.name,
    slug: body.slug,
    description: body.description,
    icon: body.icon,
    sortOrder: Number(body.sortOrder ?? 0),
    active: body.active ?? true,
  });

  return NextResponse.json(category);
}