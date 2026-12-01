const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Modèles 3D chargés par Viro (require('...glb')).
config.resolver.assetExts.push('glb', 'gltf', 'obj', 'mtl', 'vrx', 'hdr');

// Le SDK Colyseus importe `ws` (WebSocket de Node, qui dépend de zlib) en repli si
// globalThis.WebSocket est absent. React Native fournit WebSocket : on remplace `ws` par un module vide.
const defaultResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'ws') {
    return { type: 'empty' };
  }
  return (defaultResolveRequest ?? context.resolveRequest)(context, moduleName, platform);
};

module.exports = config;
