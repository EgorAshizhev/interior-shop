{
    "liveSassCompile.settings.formats";[
        {
            "format": "expanded",
            "extensionName": ".css",
            "savePath": "/css" // Output to a 'css' folder at the root
        },
        {
            "format": "compressed",
            "extensionName": ".min.css",
            "savePath": "/css/min" // Output compressed CSS to a 'css/min' folder
        }
    ],
        "liveSassCompile.settings.generateMap"; false, // Disable source map generation
            "liveSassCompile.settings.autoprefix";[
                "last 2 versions",
                "not dead",
                "> 0.2%"
            ],
                "liveSassCompile.settings.includeItems";[ // Only compile files within 'src/scss'
                    "src/scss/**/*.scss"
                ],
                    "liveSassCompile.settings.excludeItems";[ // Exclude files starting with '_'
                        "**/_*.scss"
                    ]
}