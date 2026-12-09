import { NextRequest, NextResponse } from "next/server";
import { createClient } from "next-sanity";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false,
  apiVersion: "2026-12-05",
});

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const secret = request.headers.get("x-bot-secret");
  if (secret !== process.env.BOT_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const title = (formData.get("title") as string) || "Без названия";
    const category = (formData.get("category") as string) || "gifts";
    const priceRaw = (formData.get("price") as string) || "";
    const brand = (formData.get("brand") as string) || undefined;
    const file = formData.get("file") as File | null;

    let imageAsset: string | undefined;

    if (file) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      const asset = await client.assets.upload("image", buffer, {
        filename: file.name || "photo.jpg",
        contentType: file.type || "image/jpeg",
      });
      imageAsset = asset.url;
    }

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, "-")
      .replace(/^-+|-+$/g, "");

    const product = await client.create({
      _type: "product",
      title,
      slug: { current: slug || "product" },
      category,
      brand,
      price: priceRaw ? Number(priceRaw) : null,
      images: imageAsset ? [imageAsset] : [],
      featured: false,
      isDemo: false,
    });

    return NextResponse.json({ success: true, id: product._id });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}