const scriptMap = new Map();

export {
    loadScripts,
    getScript
}

function loadScripts() {
    scriptMap.set('analytics',  ANALYTICS);
    scriptMap.set('topbar',     TOPBAR);
    scriptMap.set('middle-bar', MIDDLE_BAR);
    scriptMap.set('sidebar',   SIDEBAR1);
    scriptMap.set('square',    SQUARE1);
}

function loadScriptsDev() {
    scriptMap.set('analytics',  '<div> Analytics </div>');
    scriptMap.set('topbar',     '<div> TOPBAR </div>');
    scriptMap.set('middle-bar', '<div> MIDDLE BAR </div>');
    scriptMap.set('sidebar',   '<div> SIDEBAR </div>');
    scriptMap.set('square',    '<div> SQUARE </div>');
}

function getScript(id) {

    if (scriptMap.size == 0) {
        loadScripts();
    }
    
    return scriptMap.get(id) || '';
}

const ANALYTICS = `
                    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7961512063098822"
                    crossorigin="anonymous">
                    </script>
                    <!-- Google tag (gtag.js) -->
                    <script async src="https://www.googletagmanager.com/gtag/js?id=G-VKHRYY50JV"></script>
                    <script>
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag("js", new Date());

                    gtag("config", "G-VKHRYY50JV");
                    </script>
                `                

const TOPBAR = 
    `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7961512063098822"
    crossorigin="anonymous"></script>
<!-- Topbar1 -->
<ins class="adsbygoogle"
    style="display:inline-block;width:728px;height:90px"
    data-ad-client="ca-pub-7961512063098822"
    data-ad-slot="8036594778"></ins>
<script>
    (adsbygoogle = window.adsbygoogle || []).push({});
</script>
    `                

const MIDDLE_BAR =
`<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7961512063098822"
crossorigin="anonymous"></script>
<!-- middle-bar -->
<ins class="adsbygoogle"
style="display:block"
data-ad-client="ca-pub-7961512063098822"
data-ad-slot="9626838610"
data-ad-format="auto"
data-full-width-responsive="true"></ins>
<script>
(adsbygoogle = window.adsbygoogle || []).push({});
</script>
`    

const SIDEBAR1 = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7961512063098822"
crossorigin="anonymous"></script>
<!-- sidebar-01 -->
<ins class="adsbygoogle"
style="display:block"
data-ad-client="ca-pub-7961512063098822"
data-ad-slot="4448919158"
data-ad-format="auto"
data-full-width-responsive="true"></ins>
<script>
(adsbygoogle = window.adsbygoogle || []).push({});
</script>`

const SQUARE1 = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7961512063098822"
crossorigin="anonymous"></script>
<!-- square-01 -->
<ins class="adsbygoogle"
style="display:block"
data-ad-client="ca-pub-7961512063098822"
data-ad-slot="5584222646"
data-ad-format="auto"
data-full-width-responsive="true"></ins>
<script>
(adsbygoogle = window.adsbygoogle || []).push({});
</script>`