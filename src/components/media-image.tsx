import NextImage, { type ImageProps } from 'next/image';
export default function MediaImage(props:ImageProps){const privateOrExternal=typeof props.src==='string'&&(props.src.startsWith('/api/media/')||(props.src.startsWith('https://')&&!props.src.startsWith('https://images.unsplash.com/')));return <NextImage {...props} unoptimized={props.unoptimized??privateOrExternal}/>;}
