import { useGetTestQuery } from '../network/api/authen'
export default function Test() {
  const { data } = useGetTestQuery();
  console.log("🚀 ~ Test ~ data:", data)
  return (
    <div>Test</div>
  )
}
