import { NextResponse } from "next/server";
import { pool } from "@/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const hasDbUrl = !!process.env.DATABASE_URL;
    const dbUrlMasked = process.env.DATABASE_URL
      ? process.env.DATABASE_URL.replace(/:[^:@]+@/, ":****@")
      : "NON_DEFINIE (Variable manquante)";

    // Test de connexion directe
    const res = await pool.query("SELECT count(*)::int as count FROM products");

    return NextResponse.json({
      succes: true,
      message: "Connexion réussie à Supabase !",
      databaseUrl: dbUrlMasked,
      nombreDeProduits: res.rows[0].count,
    });
  } catch (err: any) {
    return NextResponse.json({
      succes: false,
      message: "Erreur de connexion à la base de données",
      erreurExacte: err?.message || String(err),
      codeErreur: err?.code || null,
      databaseUrlUtilisee: process.env.DATABASE_URL
        ? process.env.DATABASE_URL.replace(/:[^:@]+@/, ":****@")
        : "NON_DEFINIE",
    });
  }
}
