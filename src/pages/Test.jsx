import { useGetTestQuery } from '../network/api/authen'
export default function Test() {
  const { data, error, isLoading } = useGetTestQuery();
  console.log("🚀 ~ Test ~ data:", data)
  return (
    <div>Test</div>
  )
}
