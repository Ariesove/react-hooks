import React, { useEffect, useState } from "react";
// 输入 promise 对象 输出 数据,loading,error
export default function useRequest<T>(
  req: (params) => Promise<T>,
  params: unknown,
  options?: {
    manual?: boolean;
    deps?: any[];
  }
) {
  // loading 初始值,应该为false 合理
  const [loading, setLoading] = useState<boolean>(false);
  // 此时error 初始值为空对象更合理
  const [error, setError] = useState<null | Error>(null);
  const [data, setData] = useState<unknown | null>(null);
  // 可选参数有可能一开始就不存在
  const { manual, deps } = options || {};
  const run = async (params) => {
    try {
      setLoading(true);
      const data = await req(params);
      setData(data);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    // 考虑deps 没有传递,但是依然希望是自动化
    if (!manual) {
      run(params);
    }
  }, deps || []);
  // 考虑请求竞态
  return {
    data,
    run,
    loading,
    error,
  };
}
