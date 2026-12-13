import { useState } from 'react';
import { Store } from 'lucide-react';

/** Decorative because the adjacent store name supplies the accessible label. */
export default function StoreLogo({ src }: { src?: string }) {
  const [failedSource, setFailedSource] = useState<string>();
  return <span className="store-logo" aria-hidden="true">
    {src && failedSource !== src
      ? <img key={src} src={src} alt="" onError={() => setFailedSource(src)}/>
      : <Store size={18} strokeWidth={1.6}/>}
  </span>;
}
