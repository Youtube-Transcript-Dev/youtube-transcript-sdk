import { describe, it, expect } from "vitest";
import { YouTubeTranscript } from "./client";

describe("YouTubeTranscript URL & path validation", () => {
  it("accepts default HTTPS baseUrl and localhost http://", () => {
    expect(() => new YouTubeTranscript({ apiKey: "yt_test" })).not.toThrow();
    expect(
      () =>
        new YouTubeTranscript({
          apiKey: "yt_test",
          baseUrl: "http://localhost:3000/api/v2",
        })
    ).not.toThrow();
  });

  it("rejects insecure non-localhost http:// baseUrl", () => {
    expect(
      () =>
        new YouTubeTranscript({
          apiKey: "yt_test",
          baseUrl: "http://evil.example.com/api/v2",
        })
    ).toThrow(/https:\/\//);
  });

  it("rejects path traversal in getJob and getBatch", async () => {
    const client = new YouTubeTranscript({ apiKey: "yt_test" });
    await expect(client.getJob("../admin")).rejects.toThrow(/Invalid jobId/);
    await expect(client.getJob("..")).rejects.toThrow(/Invalid jobId/);
    await expect(client.getJob("foo?bar=1")).rejects.toThrow(/Invalid jobId/);
    await expect(client.getBatch("../v1/stats")).rejects.toThrow(/Invalid batchId/);
    await expect(client.getBatch(".")).rejects.toThrow(/Invalid batchId/);
  });
});
