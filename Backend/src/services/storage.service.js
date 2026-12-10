import ImageKit,{toFile} from '@imagekit/nodejs'

export async function uploadFile({buffer, fileName,}) {
  const imagekit = new ImageKit({ privateKey: process.env.IMAGEKIT_PRIVATE_KEY })
  const response = await imagekit.upload({
    file:await toFile(buffer),
    fileName:fileName,
    folder:"ClothingStore"

  })
  return response
}