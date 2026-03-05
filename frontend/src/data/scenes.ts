export interface Scene {
  id: number
  name: string
  status: '可用' | '开发中'
  /** 3D 场景嵌入链接，可选 */
  url?: string
  /** 左侧裁剪比例 0-100，隐藏左侧部分内容 */
  cropLeft?: number
}

export const scenes: Scene[] = [
  {
    id: 1,
    name: '城市建设',
    status: '可用',
    url: 'https://dragonir.github.io/3d/#/city',
  },
  {
    id: 2,
    name: '海岛改造',
    status: '可用',
    url: 'https://dragonir.github.io/3d/#/ocean',
    cropLeft: 15,
  },
  {
    id: 3,
    name: '红色基地参观',
    status: '可用',
    url: 'https://dragonir.github.io/3d/#/olympic',
  },
]
