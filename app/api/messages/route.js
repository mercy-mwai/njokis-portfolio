import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
export const dynamic = "force-dynamic";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
  const resend = new Resend(process.env.RESEND_API_KEY);

  if (!url || !key) {
    throw new Error(
      "Missing Supabase URL or secret key in environment variables.",
    );
  }

  return createClient(url, key);
}

export async function POST(request) {
  try {
    const supabaseAdmin = getSupabaseAdmin();
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const content = typeof body.content === "string" ? body.content.trim() : "";

    if (!name || !email || !content) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 },
      );
    }

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (name.length > 120 || email.length > 180 || content.length > 5000) {
      return NextResponse.json(
        { error: "One or more fields exceed the allowed length." },
        { status: 400 },
      );
    }

    const { data, error } = await supabaseAdmin
      .from("messages")
      .insert([{ name, email, content }])
      .select("id, created_at")
      .single();

    if (process.env.RESEND_API_KEY) {
      try {
        await resend.emails.send({
          from: process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev",
          to: process.env.CONTACT_TO_EMAIL || "mercyneemam@gmail.com",
          replyTo: email,
          subject: `New portfolio message from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\n${content}`,
        });
      } catch (emailError) {
        console.error("Failed to send notification email:", emailError);
      }
    }

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { error: "Failed to save message." },
        { status: 500 },
      );
    }

    return NextResponse.json(
      { ok: true, id: data.id, createdAt: data.created_at },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/messages error:", error);
    return NextResponse.json(
      { error: "Server configuration or request error." },
      { status: 500 },
    );
  }
}
