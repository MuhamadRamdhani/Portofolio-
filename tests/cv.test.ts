import { describe, expect, test } from "vitest";
import { cv, cvSections } from "@/lib/cv";
import { BANNED, strings } from "./banned";

describe("CV content", () => {
  test("sections follow the spec order in English", () => {
    expect(cvSections("en")).toEqual(["Summary", "Experience", "Selected projects", "Skills", "Certifications", "Education", "Other"]);
  });

  test("sections follow the spec order in Indonesian", () => {
    expect(cvSections("id")).toEqual(["Ringkasan", "Pengalaman", "Proyek pilihan", "Keahlian", "Sertifikasi", "Pendidikan", "Lainnya"]);
  });

  test("experience has three roles, newest first", () => {
    const roles = cv("en").experience;
    expect(roles).toHaveLength(3);
    expect(roles[0].title.startsWith("Full-Stack Developer")).toBe(true);
    expect(roles[0].org).toBe("PT Viriya Teknologi Data");
    expect(roles[2].org).toBe("Diskominfo Kabupaten Malang");
    expect(roles[2].period).toBe("Sep 2024 – Feb 2025");
  });

  test("selected projects stay within four lines", () => {
    expect(cv("en").projects.length).toBeLessThanOrEqual(4);
  });

  test("CV carries the phone number but nothing else that is banned", () => {
    for (const lang of ["en", "id"] as const) {
      const data = cv(lang);
      expect(data.header.phone).toBe("+62 857-6146-4821");
      const { phone: _phone, ...rest } = data.header;
      const all = strings({ ...data, header: rest });
      for (const s of all) for (const b of BANNED) expect(s, `"${s}" matches ${b}`).not.toMatch(b);
    }
  });

  test("HackerRank credential ID and D3 degree are present", () => {
    const text = JSON.stringify(cv("en"));
    expect(text).toContain("BCC66E825044");
    expect(text).toContain("D3 (A.Md.)");
  });
});
