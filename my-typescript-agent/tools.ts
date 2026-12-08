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
      "washingtonpost.com",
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
      "seattletimes.com", // cSpell:ignore seattletimes
      // San Francisco outlets (untested)
      "sfchronicle.com", // cSpell:ignore sfchronicle
      "sfgate.com", // cSpell:ignore sfgate
      "kqed.org", // cSpell:ignore kqed
      "sfbg.com", // cSpell:ignore sfbg
      "sfgagte.com", // cSpell:ignore sfgagte
      "sfweekly.com", // cSpell:ignore sfweekly
      "48hills.org", // cSpell:ignore 48hills
      "eastbayexpress.com", // cSpell:ignore eastbayexpress
      "berkeleyside.org",
      "berkeleyx.org",
      "berkeleydailyplanet.com",
      "dailycal.org", // cSpell:ignore dailycal
      "paloaltoonline.com",
      "metrosiliconvalley.com",
      "sanjoseinside.com",
      "theinformation.com",
      "techcrunch.com",
      // Los Angeles outlets (untested)
      "laweekly.com", // cSpell:ignore laweekly
      "pasadenaweekly.com", // cSpell:ignore pasadenaweekly
      // Chicago outlets (untested)
      "chicagoreader.com", // cSpell:ignore chicagoreader
      "chicago.suntimes.com", // cSpell:ignore suntimes
      "chicagoist.com", // cSpell:ignore chicagoist
      "blockclubchicago.org", // cSpell:ignore blockclubchicagom
      // New York outlets (untested)
      "villagevoice.com",  // cSpell:ignore villagevoice
      "gothamist.com",  // cSpell:ignore gothamist
      "amny.com",  // cSpell:ignore amny
      "brooklynpaper.com",  // cSpell:ignore brooklynpaper
      "queenseagle.com",  // cSpell:ignore queenseagle
      "queensledger.com",  // cSpell:ignore queensledger
      "msg.com",  // cSpell:ignore msg
      "barclayscenter.com",  // cSpell:ignore barclayscenter
      "brooklynvegan.com",  // cSpell:ignore brooklynvegan
      "bam.org",
      "brooklynmuseum.org",  // cSpell:ignore brooklynmuseum
    ],
    user_location: {
      type: "approximate",
      country: "US",
      timezone: "America/Los_Angeles",
    },
  },
];
