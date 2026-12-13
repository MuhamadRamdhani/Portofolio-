import { describe, expect, test } from "vitest";
import { cv, cvSections } from "@/lib/cv";
import { BANNED, strings } from "./banned";

describe("CV content", () => {
  test("sections follow the owner's classic CV order in English", () => {
    expect(cvSections("en")).toEqual(["Summary", "Education", "Work experience", "Selected projects", "Certifications", "Organisational experience", "Skills"]);
  });

  test("sections follow the owner's classic CV order in Indonesian", () => {
    expect(cvSections("id")).toEqual(["Profil", "Pendidikan", "Pengalaman kerja", "Proyek pilihan", "Sertifikasi", "Pengalaman organisasi", "Keahlian"]);
  });

  test("work experience has four roles, newest first, including the freelance facilitator role", () => {
    const roles = cv("en").experience;
    expect(roles).toHaveLength(4);
    expect(roles[0].title.startsWith("Full-Stack Developer")).toBe(true);
    expect(roles[0].org).toBe("PT Viriya Teknologi Data");
    expect(roles[2].period).toBe("Sep 2025");
    expect(roles[3].org).toBe("Diskominfo Kabupaten Malang");
    expect(roles[3].period).toBe("Sep 2024 – Feb 2025");
  });

  test("education carries dates, GPA and campus achievements; organisations carry dates and bullets", () => {
    for (const lang of ["en", "id"] as const) {
      const d = cv(lang);
      expect(d.education.period).toMatch(/2022 – .*2025/);
      expect(d.education.bullets.join(" ")).toMatch(/3[.,]58/);
      expect(d.education.bullets.join(" ")).toMatch(/Laravel/);
      expect(d.organisation).toHaveLength(2);
      for (const o of d.organisation) expect(o.bullets.length).toBeGreaterThan(0);
    }
  });

  test("selected projects stay within four lines", () => {
    expect(cv("en").projects.length).toBeLessThanOrEqual(4);
  });

  test("CV source carries no phone number and nothing else that is banned", () => {
    for (const lang of ["en", "id"] as const) {
      const data = cv(lang);
      expect(data.header).not.toHaveProperty("phone");
      for (const s of strings(data)) for (const b of BANNED) expect(s, `"${s}" matches ${b}`).not.toMatch(b);
    }
  });

  test("HackerRank credential ID and D3 degree are present", () => {
    const text = JSON.stringify(cv("en"));
    expect(text).toContain("BCC66E825044");
    expect(text).toContain("D3 (A.Md.)");
  });
});

test("HackerRank JavaScript (Basic) is listed right after the Software Engineer certificate", () => {
  for (const lang of ["en", "id"] as const) {
    const certs = cv(lang).certifications;
    expect(certs[0]).toContain("BCC66E825044");
    expect(certs[1]).toBe(`JavaScript (Basic) · HackerRank · ${lang === "en" ? "Dec" : "Des"} 2026 · ID A882C0B560C7`);
  }
});
