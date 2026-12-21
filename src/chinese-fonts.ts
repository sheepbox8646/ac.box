// Maple Mono CN is split into hundreds of unicode-range shards, and its CSS
// alone is ~200 KB gzipped. Only Chinese visitors need it, so main.ts loads
// this module lazily for the zh-CN locale instead of bundling it for everyone.
import '@chinese-fonts/maple-mono-cn/dist/MapleMono-CN-Regular/result.css'
import '@chinese-fonts/maple-mono-cn/dist/MapleMono-CN-SemiBold/result.css'
