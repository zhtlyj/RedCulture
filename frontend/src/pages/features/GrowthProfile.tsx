import GrowthPortrait from '../../components/features/GrowthProfile/GrowthPortrait'
import LaborLiteracyCurve from '../../components/features/GrowthProfile/LaborLiteracyCurve'
import DataDrivenInsight from '../../components/features/GrowthProfile/DataDrivenInsight'

function GrowthProfile() {
  return (
    <div className="page-module">
      <header className="module-header">
        <span className="module-tag">AI赋能</span>
        <h1>动态成长画像</h1>
        <p>AI生成学生劳动素养发展曲线 · 数据驱动 + 智能辅助决策</p>
      </header>
      <div className="module-body">
        <GrowthPortrait />
        <LaborLiteracyCurve />
        <DataDrivenInsight />
      </div>
    </div>
  )
}

export default GrowthProfile
