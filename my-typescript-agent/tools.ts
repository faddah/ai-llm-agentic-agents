import Anthropic from "@anthropic-ai/sdk";

/* *
export const TOOLS: Anthropic.Tool[] = [{
  name: "read_file",
  description: "Read a UTF-8 text file and return its contents.",
  input_schema: {
    type: "object",
    properties: { path: { type: "string", description: "Relative file path" } },
    required: ["path"],
  },
}];
* */

export const TOOLS: Anthropic.ToolUnion[] = [
  {
    name: "read_file",
    description: "Read a UTF-8 text file and return its contents.",
    input_schema: {
      type: "object",
      properties: { path: { type: "string", description: "Relative file path" } },
      required: ["path"],
    },
  },
  {
    type: "web_search_20260318",
    name: "web_search",
    max_uses: 5, // cap searches per request to control cost
    allowed_domains: [
      // National outlets that passed the crawler check in your Python run
      "npr.org",
      "cnn.com",
      "cbsnews.com",
      "abcnews.go.com",
      "nbcnews.com",
      "pbs.org",
      // Portland, OR outlets (untested)
      "wweek.com/",
      "portlandmercury.com/",
      "kgw.com/",
      "koin.com/",
      "kptv.com/",
      "katu.com/",
      // Seattle outlets (untested)
      "king5.com",
      "komonews.com", // cSpell:ignore komonews
      "kiro7.com",
      "mynorthwest.com", // cSpell:ignore mynorthwest
      "kuow.org",
      "geekwire.com", // cSpell:ignore geekwire
      "thestranger.com", // cSpell:ignore thestranger
    ],
    user_location: {
      type: "approximate",
      country: "US",
      timezone: "America/Los_Angeles",
    },
  },
];
