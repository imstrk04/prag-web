import fs from "fs";
import path from "path";
import type { CorpusChunk, LearnerProfile } from "@/types";

let cachedCorpus: CorpusChunk[] | null = null;
const profileCache = new Map<string, LearnerProfile>();

function getDataDir(): string {
  return path.join(process.cwd(), "src", "data");
}

export function getCorpus(): CorpusChunk[] {
  if (cachedCorpus) return cachedCorpus;
  const filePath = path.join(getDataDir(), "corpus.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  cachedCorpus = JSON.parse(raw) as CorpusChunk[];
  return cachedCorpus;
}

export function getParticipantIds(): string[] {
  const profilesDir = path.join(getDataDir(), "profiles");
  if (!fs.existsSync(profilesDir)) return [];
  return fs
    .readdirSync(profilesDir)
    .filter((f) => f.endsWith("_profile.json"))
    .map((f) => f.replace("_profile.json", ""))
    .sort();
}

export function getProfile(participantId: string): LearnerProfile | null {
  if (profileCache.has(participantId)) {
    return profileCache.get(participantId)!;
  }
  const filePath = path.join(
    getDataDir(),
    "profiles",
    `${participantId}_profile.json`
  );
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const profile = JSON.parse(raw) as LearnerProfile;
  profileCache.set(participantId, profile);
  return profile;
}
