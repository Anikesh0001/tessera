const R = (s) => s.trim().split('\n').map((l) => l.split('|').map((x) => x.trim()));
export const STATUS = R(`100|Continue|Send the request body; the headers were fine
101|Switching Protocols|The server agrees to change protocol, usually to WebSocket
102|Processing|WebDAV: still working, no response yet
103|Early Hints|Headers the browser can act on before the final response
200|OK|The request worked
201|Created|A new resource was made, often with a Location header
202|Accepted|Queued for later; not finished yet
203|Non-Authoritative Information|A proxy changed the original response
204|No Content|Worked, and there is nothing to return
205|Reset Content|Worked; the client should clear its form
206|Partial Content|Part of a file, in answer to a Range request
207|Multi-Status|WebDAV: several results in one response
208|Already Reported|WebDAV: members were already listed
226|IM Used|The response is a delta of the resource
300|Multiple Choices|More than one version is available
301|Moved Permanently|Use the new address from now on; search engines follow it
302|Found|Temporarily elsewhere; browsers may switch to GET
303|See Other|Fetch the result with GET from another address
304|Not Modified|Your cached copy is still good
307|Temporary Redirect|Temporarily elsewhere, keep the same method
308|Permanent Redirect|Permanently elsewhere, keep the same method
400|Bad Request|The server could not understand the request
401|Unauthorized|You are not signed in, or the token is bad
402|Payment Required|Reserved, used by some paid APIs
403|Forbidden|Signed in or not, you may not have this
404|Not Found|Nothing lives at this address
405|Method Not Allowed|The address exists but not for this method
406|Not Acceptable|No version matches your Accept headers
407|Proxy Authentication Required|Sign in to the proxy first
408|Request Timeout|The client took too long to send the request
409|Conflict|The change clashes with the current state
410|Gone|It was here and has been removed for good
411|Length Required|Content-Length is missing
412|Precondition Failed|An If-Match or similar condition was false
413|Content Too Large|The body is over the server’s limit
414|URI Too Long|The address is too long
415|Unsupported Media Type|The body format is not accepted
416|Range Not Satisfiable|The requested byte range does not exist
417|Expectation Failed|The Expect header cannot be met
418|I’m a Teapot|A 1998 April Fools’ joke that stuck
421|Misdirected Request|This server cannot answer for that host
422|Unprocessable Content|Well-formed, but the values are not valid
423|Locked|WebDAV: the resource is locked
424|Failed Dependency|WebDAV: an earlier step failed
425|Too Early|The server will not risk a replayed request
426|Upgrade Required|Switch to a newer protocol
428|Precondition Required|Send a condition such as If-Match
429|Too Many Requests|Rate limited; check Retry-After
431|Request Header Fields Too Large|Headers, often cookies, are too big
451|Unavailable For Legal Reasons|Blocked because of a legal demand
500|Internal Server Error|The server hit an unexpected error
501|Not Implemented|The server does not support this method
502|Bad Gateway|The server behind the proxy gave a bad answer
503|Service Unavailable|Overloaded or down for maintenance
504|Gateway Timeout|The server behind the proxy took too long
505|HTTP Version Not Supported|That HTTP version is not supported
506|Variant Also Negotiates|A content negotiation loop in the config
507|Insufficient Storage|WebDAV: no space left
508|Loop Detected|WebDAV: an endless loop was found
510|Not Extended|Further extensions are required
511|Network Authentication Required|Sign in to the network, as on hotel Wi-Fi`);
export const HEADERS = R(`Accept|Request|Formats the client can read|Accept: application/json
Accept-Encoding|Request|Compression the client understands|Accept-Encoding: gzip, br, zstd
Accept-Language|Request|Preferred languages|Accept-Language: en-IN, en;q=0.8
Accept-Ranges|Response|Whether partial downloads are supported|Accept-Ranges: bytes
Access-Control-Allow-Credentials|Response|Allows cookies on cross-site requests|Access-Control-Allow-Credentials: true
Access-Control-Allow-Headers|Response|Headers a cross-site request may send|Access-Control-Allow-Headers: Authorization
Access-Control-Allow-Methods|Response|Methods a cross-site request may use|Access-Control-Allow-Methods: GET, POST
Access-Control-Allow-Origin|Response|Which sites may read the response|Access-Control-Allow-Origin: https://example.com
Access-Control-Expose-Headers|Response|Extra headers scripts may read|Access-Control-Expose-Headers: X-Total
Access-Control-Max-Age|Response|Seconds to remember a preflight answer|Access-Control-Max-Age: 600
Age|Response|Seconds the copy has sat in a cache|Age: 120
Allow|Response|Methods this address supports|Allow: GET, HEAD
Authorization|Request|Credentials for the request|Authorization: Bearer <token>
Cache-Control|Both|How long and where to cache|Cache-Control: max-age=3600, public
Connection|Both|Keep or close the connection (HTTP/1)|Connection: keep-alive
Content-Disposition|Response|Show inline or download, with a file name|Content-Disposition: attachment; filename="a.pdf"
Content-Encoding|Both|Compression used on the body|Content-Encoding: br
Content-Language|Response|Language of the content|Content-Language: en
Content-Length|Both|Body size in bytes|Content-Length: 348
Content-Range|Response|Which part of a file this is|Content-Range: bytes 0-99/1000
Content-Security-Policy|Response|What the page may load and run|Content-Security-Policy: default-src 'self'
Content-Type|Both|Format of the body|Content-Type: text/html; charset=utf-8
Cookie|Request|Cookies for this site|Cookie: id=abc
Cross-Origin-Embedder-Policy|Response|Requires permission for embedded resources|Cross-Origin-Embedder-Policy: require-corp
Cross-Origin-Opener-Policy|Response|Separates the page from its opener|Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy|Response|Who may embed this resource|Cross-Origin-Resource-Policy: same-site
Date|Both|When the message was made|Date: Sun, 20 Dec 2026 10:00:00 GMT
ETag|Response|Version tag for caching|ETag: "33a64df5"
Expires|Response|Old-style cache expiry date|Expires: Mon, 21 Dec 2026 10:00:00 GMT
Forwarded|Request|Original client details through proxies|Forwarded: for=192.0.2.1; proto=https
Host|Request|The site being asked for|Host: example.com
If-Match|Request|Only act if the version matches|If-Match: "33a64df5"
If-Modified-Since|Request|Send only if newer than this|If-Modified-Since: Sat, 19 Dec 2026 10:00:00 GMT
If-None-Match|Request|Send only if the version changed|If-None-Match: "33a64df5"
Last-Modified|Response|When the resource last changed|Last-Modified: Sat, 19 Dec 2026 10:00:00 GMT
Link|Response|Related resources, such as preloads|Link: </app.css>; rel=preload; as=style
Location|Response|Where to go next|Location: /new-page
Origin|Request|The site making a cross-site request|Origin: https://example.com
Permissions-Policy|Response|Which browser features are allowed|Permissions-Policy: camera=()
Range|Request|Ask for part of a file|Range: bytes=0-1023
Referer|Request|The page that linked here|Referer: https://example.com/a
Referrer-Policy|Response|How much referrer to share|Referrer-Policy: strict-origin-when-cross-origin
Retry-After|Response|How long to wait before trying again|Retry-After: 120
Sec-Fetch-Site|Request|Whether the request is same-site|Sec-Fetch-Site: same-origin
Server|Response|Server software name|Server: nginx
Server-Timing|Response|Timing figures for dev tools|Server-Timing: db;dur=53
Set-Cookie|Response|Store a cookie|Set-Cookie: id=abc; Secure; HttpOnly; SameSite=Lax
Strict-Transport-Security|Response|Always use HTTPS|Strict-Transport-Security: max-age=63072000
Transfer-Encoding|Both|Body sent in chunks (HTTP/1.1)|Transfer-Encoding: chunked
Upgrade|Both|Switch protocol|Upgrade: websocket
User-Agent|Request|The client software|User-Agent: curl/8.9.0
Vary|Response|Request headers that change the response|Vary: Accept-Encoding
WWW-Authenticate|Response|How to sign in|WWW-Authenticate: Bearer
X-Content-Type-Options|Response|Stop browsers guessing the type|X-Content-Type-Options: nosniff
X-Forwarded-For|Request|Client address through proxies|X-Forwarded-For: 203.0.113.7
X-Frame-Options|Response|Who may frame the page (older)|X-Frame-Options: DENY
X-Robots-Tag|Response|Search engine rules|X-Robots-Tag: noindex`);
export const MIME = R(`.aac|audio/aac
.apk|application/vnd.android.package-archive
.avif|image/avif
.avi|video/x-msvideo
.bin|application/octet-stream
.bmp|image/bmp
.bz2|application/x-bzip2
.css|text/css
.csv|text/csv
.doc|application/msword
.docx|application/vnd.openxmlformats-officedocument.wordprocessingml.document
.dmg|application/x-apple-diskimage
.eot|application/vnd.ms-fontobject
.epub|application/epub+zip
.exe|application/vnd.microsoft.portable-executable
.flac|audio/flac
.geojson|application/geo+json
.gif|image/gif
.gz|application/gzip
.heic|image/heic
.heif|image/heif
.htm|text/html
.html|text/html
.ico|image/vnd.microsoft.icon
.ics|text/calendar
.jar|application/java-archive
.jpeg|image/jpeg
.jpg|image/jpeg
.js|text/javascript
.json|application/json
.jsonld|application/ld+json
.jxl|image/jxl
.m3u8|application/vnd.apple.mpegurl
.m4a|audio/mp4
.m4v|video/mp4
.md|text/markdown
.mid|audio/midi
.mjs|text/javascript
.mkv|video/matroska
.mov|video/quicktime
.mp3|audio/mpeg
.mp4|video/mp4
.mpeg|video/mpeg
.msi|application/x-msdownload
.odp|application/vnd.oasis.opendocument.presentation
.ods|application/vnd.oasis.opendocument.spreadsheet
.odt|application/vnd.oasis.opendocument.text
.oga|audio/ogg
.ogg|audio/ogg
.ogv|video/ogg
.opus|audio/ogg
.otf|font/otf
.pdf|application/pdf
.php|application/x-httpd-php
.png|image/png
.ppt|application/vnd.ms-powerpoint
.pptx|application/vnd.openxmlformats-officedocument.presentationml.presentation
.ps|application/postscript
.rar|application/vnd.rar
.rtf|application/rtf
.sh|application/x-sh
.sql|application/sql
.svg|image/svg+xml
.tar|application/x-tar
.tif|image/tiff
.tiff|image/tiff
.toml|application/toml
.ts|video/mp2t
.tsv|text/tab-separated-values
.ttf|font/ttf
.txt|text/plain
.vcf|text/vcard
.vtt|text/vtt
.wasm|application/wasm
.wav|audio/wav
.weba|audio/webm
.webm|video/webm
.webmanifest|application/manifest+json
.webp|image/webp
.woff|font/woff
.woff2|font/woff2
.xhtml|application/xhtml+xml
.xls|application/vnd.ms-excel
.xlsx|application/vnd.openxmlformats-officedocument.spreadsheetml.sheet
.xml|application/xml
.yaml|application/yaml
.yml|application/yaml
.zip|application/zip
.zst|application/zstd
.7z|application/x-7z-compressed`);
export const GIT = R(`Start|git init|Make this folder a repository
Start|git clone <url>|Copy a repository to this computer
Start|git config --global user.name "Name"|Set the name on your commits
Everyday|git status|What changed and what is staged
Everyday|git add -p|Choose changes to stage, piece by piece
Everyday|git commit -m "message"|Save the staged changes
Everyday|git pull --rebase|Get remote changes and put yours on top
Everyday|git push -u origin HEAD|Send this branch and remember where
Branches|git switch -c <name>|Create a branch and move to it
Branches|git switch -|Go back to the previous branch
Branches|git merge <branch>|Bring another branch into this one
Branches|git rebase main|Replay your commits on top of main
Branches|git branch -d <name>|Delete a merged branch
Branches|git push origin --delete <name>|Delete a branch on the remote
Look|git log --oneline --graph --all|History as a compact graph
Look|git diff --staged|What the next commit will contain
Look|git blame <file>|Who last changed each line
Look|git log -S "text"|Commits that added or removed this text
Look|git show <commit>|One commit in full
Undo|git restore <file>|Throw away unstaged edits to a file
Undo|git restore --staged <file>|Unstage a file, keep the edits
Undo|git commit --amend|Fix the last commit (before pushing)
Undo|git reset --soft HEAD~1|Undo the last commit, keep changes staged
Undo|git reset --hard HEAD~1|Delete the last commit and its changes
Undo|git revert <commit>|Undo a pushed commit with a new one
Undo|git reflog|Find commits you thought were lost
Undo|git merge --abort|Back out of a merge with conflicts
Save for later|git stash push -m "note"|Put changes aside
Save for later|git stash pop|Bring them back
Save for later|git cherry-pick <commit>|Copy one commit to this branch
Tidy|git rebase -i HEAD~3|Edit, join or reorder the last 3 commits
Tidy|git fetch --prune|Forget branches deleted on the remote
Tidy|git clean -nd|Preview which untracked files would go
Tidy|git clean -fd|Delete untracked files and folders
Tags|git tag -a v1.0.0 -m "First release"|Mark a release
Tags|git push --tags|Send tags to the remote
Find bugs|git bisect start|Binary search for the commit that broke it
Other|git rm --cached <file>|Stop tracking a file but keep it
Other|git remote -v|List remotes
Other|git worktree add ../dir <branch>|Check out a second branch in another folder`);
export const REGEX = [
  ['Email', String.raw`[\w.+-]+@[\w-]+(?:\.[\w-]+)+`, 'ana@example.com'], ['Web address', String.raw`https?:\/\/[^\s/$.?#][^\s]*`, 'https://example.com/a?b=1'], ['Domain name', String.raw`(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}`, 'shop.example.co.uk'], ['IPv4 address', String.raw`\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b`, '192.168.0.1'], ['Date (YYYY-MM-DD)', String.raw`\b\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])\b`, '2026-12-20'], ['Date (DD/MM/YYYY)', String.raw`\b(?:0?[1-9]|[12]\d|3[01])\/(?:0?[1-9]|1[0-2])\/\d{4}\b`, '20/12/2026'], ['Time (24-hour)', String.raw`\b(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?\b`, '23:59'], ['Hex colour', String.raw`#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b`, '#1b7f79'], ['UUID', String.raw`[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}`, '0192f0c1-2b7a-7cc3-98c4-dc0c0c07398f'], ['Whole number', String.raw`[-+]?\b\d+\b`, '-42'], ['Decimal number', String.raw`[-+]?\d*\.?\d+(?:[eE][-+]?\d+)?`, '3.14e-2'], ['Phone (international)', String.raw`\+[1-9]\d{0,2}[\s-]?\d[\d\s-]{6,12}\d`, '+91 98765 43210'], ['Indian mobile', String.raw`(?:\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}\b`, '98765 43210'], ['Indian PIN code', String.raw`\b[1-9]\d{2}\s?\d{3}\b`, '570001'], ['PAN', String.raw`\b[A-Z]{5}\d{4}[A-Z]\b`, 'ABCDE1234F'], ['US ZIP code', String.raw`\b\d{5}(?:-\d{4})?\b`, '94103-1234'], ['UK postcode', String.raw`\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b`, 'SW1A 1AA'], ['Slug', String.raw`\b[a-z0-9]+(?:-[a-z0-9]+)+\b`, 'my-first-post'], ['Semantic version', String.raw`\bv?\d+\.\d+\.\d+(?:-[\w.]+)?(?:\+[\w.]+)?\b`, '2.1.0-beta.3'], ['HTML tag', String.raw`<\/?[a-zA-Z][^>]*>`, '<a href="#">'], ['Quoted text', String.raw`"(?:[^"\\]|\\.)*"`, '"hello \\"you\\""'], ['Repeated word', String.raw`\b(\w+)\s+\1\b`, 'the the'], ['Strong password (8+, mixed)', String.raw`(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}`, 'Aa1!aaaa'], ['Spaces at line ends', String.raw`[ \t]+$`, 'text   '], ['File extension', String.raw`\.([A-Za-z0-9]+)$`, 'photo.jpeg'], ['MAC address', String.raw`\b(?:[0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}\b`, '00:1A:2b:3C:4d:5E'], ['Hashtag', String.raw`#\w*[A-Za-z]\w*`, '#launch'], ['YouTube video ID', String.raw`(?:youtu\.be\/|v=|shorts\/)([\w-]{11})`, 'https://youtu.be/abcdefghijk']];
export const IGN = { Node: 'node_modules/\nnpm-debug.log*\nyarn-error.log*\n.pnpm-store/\n.npm/\ndist/\ncoverage/\n*.tsbuildinfo\n.env\n.env.*\n!.env.example', 'Next.js': '.next/\nout/\nnext-env.d.ts\n.vercel/', Vite: 'dist/\ndist-ssr/\n*.local', Python: '__pycache__/\n*.py[cod]\n*.egg-info/\nbuild/\ndist/\n.venv/\nvenv/\n.pytest_cache/\n.mypy_cache/\n.ruff_cache/\n.ipynb_checkpoints/\n.coverage\nhtmlcov/', Django: '*.log\nlocal_settings.py\ndb.sqlite3\nmedia/\nstaticfiles/', Java: '*.class\n*.jar\n*.war\ntarget/\n.gradle/\nbuild/\nhs_err_pid*', Android: '.gradle/\nlocal.properties\n*.apk\n*.aab\n.cxx/\n*.keystore\n!debug.keystore', Go: 'bin/\n*.exe\n*.test\n*.out\nvendor/', Rust: 'target/\n**/*.rs.bk', 'C / C++': '*.o\n*.obj\n*.so\n*.dylib\n*.a\n*.exe\nbuild/\nCMakeCache.txt\nCMakeFiles/', PHP: 'vendor/\ncomposer.phar\n.phpunit.result.cache', Laravel: '/vendor/\n/node_modules/\n/public/storage\n/storage/*.key\n.env', Ruby: '*.gem\n.bundle/\nvendor/bundle/\nlog/\ntmp/', Swift: '.build/\nDerivedData/\nxcuserdata/\n*.xcuserstate\nPods/', Flutter: '.dart_tool/\n.packages\nbuild/\n.flutter-plugins\n.flutter-plugins-dependencies', Unity: '[Ll]ibrary/\n[Tt]emp/\n[Oo]bj/\n[Bb]uild/\n[Ll]ogs/\n[Uu]ser[Ss]ettings/', Terraform: '.terraform/\n*.tfstate\n*.tfstate.*\n*.tfvars\ncrash.log', macOS: '.DS_Store\n.AppleDouble\n._*\n.Spotlight-V100\n.Trashes', Windows: 'Thumbs.db\nehthumbs.db\nDesktop.ini\n$RECYCLE.BIN/', Linux: '*~\n.directory\n.Trash-*\n.nfs*', 'VS Code': '.vscode/*\n!.vscode/settings.json\n!.vscode/extensions.json\n!.vscode/launch.json', JetBrains: '.idea/\n*.iml\nout/', Vim: '[._]*.s[a-v][a-z]\nSession.vim\ntags' };
