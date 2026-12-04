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
        ],
        "user_location": {
            "type": "approximate",
            "country": "US",
            "timezone": "America/Los_Angeles"
        },
    },
]
