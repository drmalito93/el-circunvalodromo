// Public asset directories must not survive as URL prefixes in the
// portable module. Also catch paths built dynamically, such as a directory
// concatenated with a rock type and suffix, which a full-path regex misses.
export function checkPackedCode(code,files){
  const roots=new Set()
  for(const name of files)if(name.includes('/'))roots.add(name.split('/')[0])
  for(const match of code.matchAll(/["'\x60](?:\.?\/)?([\w.-]+)\//g)){
    const [prefix,root]=match
    // MediaBunny selects "audio/" or "video/" in its container MIME type.
    if((root==='audio'||root==='video')&&prefix.length===root.length+2&&code[match.index+prefix.length]===prefix[0])continue
    if(roots.has(root))throw Error('Unpacked path in '+root+'/ — use complete file literals in the game code.')
  }
}
