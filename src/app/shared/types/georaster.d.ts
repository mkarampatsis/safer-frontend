declare module 'georaster' {
  export default function parseGeoraster(
    data: ArrayBuffer | string
  ): Promise<any>;
}