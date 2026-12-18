import { adminFirestore } from "@/lib/firebaseAdmin";
import type { Profile } from "@/types/profile";

const PROFILE_DOC_ID = "main";

const FALLBACK_PROFILE: Profile = {
  name: "Karl Caniel",
  role: "Software Engineer",
  summary:
    "Full-stack and systems developer building reliable web applications, cross-platform mobile apps, and fault-tolerant backend automation pipelines.",
  proof:
    "Focused on clean architecture, maintainable codebases, and shipping practical software across Next.js, TypeScript, Python, PHP, and Flutter.",
  skills: [
    "TypeScript",
    "Next.js",
    "React",
    "Python",
    "PHP",
    "Flutter",
    "PostgreSQL",
    "MySQL",
    "Firebase",
    "Supabase",
  ],
  github: "https://github.com/MagbanuaKarl",
  linkedin: "",
  resumeUrl: "",
};

export async function getProfile(): Promise<Profile> {
  if (!adminFirestore) {
    return FALLBACK_PROFILE;
  }

  try {
    const snap = await adminFirestore
      .collection("profile")
      .doc(PROFILE_DOC_ID)
      .get();

    if (!snap.exists) {
      return FALLBACK_PROFILE;
    }

    const data = snap.data() as Partial<Profile>;
    return {
      ...FALLBACK_PROFILE,
      ...data,
      skills: Array.isArray(data.skills)
        ? data.skills
        : FALLBACK_PROFILE.skills,
    };
  } catch (err) {
    console.error("[getProfile] Failed to fetch profile from Firestore:", err);
    return FALLBACK_PROFILE;
  }
}
