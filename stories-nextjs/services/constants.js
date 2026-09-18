
export {
    Env,
    CategoryUrl,
    CategoryTagUrl,
    Category,
    CategoryTitle,
    SearchKeyWords,
    SocialLinks,
    SecureKeys,
    AdProps,
    AdProps_VI
}

const Env = {
    website : "https://www.openkode.io",
    title:    "Discover open source projects across all platforms.",
    description: "Discover open source projects across all platforms",
    postsLimit: 9,
    relatedPostsLimit: 9,
    projectsLimit: 15,
    relatedProjectsLimit: 9,
    production: false,
    pubId: 'ca-pub-7961512063098822',
    analyticsId: 'G-GH3WVF3V1B'
}

const AdProps = {
    topbar : {mode: "fixed", slotId: "8036594778", width: "728px", height: "90px"},
    middlebar : {mode: "responsive", slotId: "9626838610"},
    square: {mode: "responsive", slotId: "5584222646"},
    sidebar: {mode: "responsive", slotId: "4448919158"}
}

const AdProps_VI = {
    topbar : {mode: "fixed", slotId: "pw_16228", width: "728px", height: "90px"},
    middlebar : {mode: "responsive", slotId: "9626838610"},
    square: {mode: "responsive", slotId: "5584222646"},
    sidebar: {mode: "responsive", slotId: "4448919158"}
}

const SecureKeys = {
    authKey : "f962dcb08200ebdb8d3af28e156dd02eefe6d7e3d8267d7a2c3d7526a11d10f5"
}

const CategoryUrl = {
    "projects"   : "/projects/",
    "articles"   : "/articles/",
    "tech-stack" : "/tech-stack/",
    "news"       : "/news/",
    "author"     : "/author/"
}

const CategoryTagUrl = {
    "projects"   : "/projects?tag=",
    "articles"   : "/articles/tag/",
    "tech-stack" : "/tech-stack/tag/",
    "news"       : "/news/tag/"
}

const Category = {
    projects:  "projects",
    articles : "articles",
    techstack: "tech-stack",
    news: "news"
}

const CategoryTitle = {
    projects:  "Open Source Projects",
    articles : "Latest software development resources, trends, best practices",
    "tech-stack": "Tech Stack of software products or used in the organization",
    news: "Software development news"
}

const SearchKeyWords = [
    'Java',
    'Docker',
    'Git',
    'React',
    'NextJs',
    'Spring boot',
    'Laravel'
]

const SocialLinks = {
    fb: "https://www.facebook.com/pages/blackslate",
    tw: "https://twitter.com/blackslate",
    tm: "https://t.me/black_slate",
    gh: "https://github.com/blackslate-samples/",
    rss: "/rss.xml",
    ds: "https://discord.gg/wmQAZsdVeJ"
}