"""
    Tool definitions available to the agent.
"""
TOOLS = [
    {
        "name": "read_file",
        "description": "Read a UTF-8 text file and return its contents.",
        "input_schema": {
            "type": "object",
            "properties": {"path": {"type": "string", "description": "Relative file path"}},
            "required": ["path"],
        },
    },
    {
        "name": "list_files",
        "description": "List the files and folders in a directory. Folder names end with /.",
        "input_schema": {
            "type": "object",
            "properties": {
                "path": {
                    "type": "string",
                    "description": "Relative directory path, e.g. '.'"
                }
            },
            "required": ["path"],
        },
    },
    {
        "type": "web_search_20260318",
        "name": "web_search",
        "max_uses": 5,  # cap searches per request to control cost
        # Optional:
        "allowed_domains": [
            "npr.org",
            "cnn.com",
            "washingtonpost.com",
            "cbsnews.com",
            "abcnews.go.com",
            "nbcnews.com",
            "pbs.org",
            # Portland outlets
            "wweek.com/",
            "portlandmercury.com/",
            "kgw.com/",
            "koin.com/",
            "kptv.com/",
            "katu.com/",
            # Seattle outlets
            "king5.com",
            "komonews.com",
            "kiro7.com",
            "mynorthwest.com",
            "kuow.org",
            "geekwire.com",
            "thestranger.com",
            "seattletimes.com",
            # San Francisco outlets
            "sfchronicle.com",
            "sfgate.com",
            "kqed.org",
            "sfbg.com",
            "sfweekly.com",
            "48hills.org",
            "eastbayexpress.com",
            "berkeleyside.org",
            "berkeleyx.org",
            "berkeleydailyplanet.com",
            "dailycal.org",
            "paloaltoonline.com",
            "metrosiliconvalley.com",
            "sanjoseinside.com",
            "theinformation.com",
            "techcrunch.com",
            # Los Angeles outlets"
            "laweekly.com",
            "pasadenaweekly.com",
            # Chicago outlets (untested)
            "chicagoreader.com",
            "chicago.suntimes.com",
            "chicagoist.com",
            "blockclubchicago.org",
            # New York outlets (untested)
            "villagevoice.com",  # cSpell:ignore villagevoice
            "gothamist.com",  # cSpell:ignore gothamist
            "amny.com",  # cSpell:ignore amny
            "brooklynpaper.com",  # cSpell:ignore brooklynpaper
            "queenseagle.com",  # cSpell:ignore queenseagle
            "queensledger.com",  # cSpell:ignore queensledger
            "msg.com",  # cSpell:ignore msg
            "barclayscenter.com",  # cSpell:ignore barclayscenter
            "brooklynvegan.com",  # cSpell:ignore brooklynvegan
            "bam.org",
            "brooklynmuseum.org", 
        ],
        "user_location": {
            "type": "approximate",
            "country": "US",
            "timezone": "America/Los_Angeles"
        },
    },
]
