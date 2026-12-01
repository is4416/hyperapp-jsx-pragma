declare global {
	namespace JSX {
		interface IntrinsicElements {
			[tag: string]: any
		}
	}
}

export default function h(
	type       : any,
	props      : any,
	...children: any[]
): any
