// Run in the same Codespace as the FreeLLMAPI server.
async function main() {
  const key = process.env.FREELLMAPI_API_KEY?.trim();
  if (!key) throw new Error('FreeLLMAPI Keys 화면의 통합 키를 FREELLMAPI_API_KEY에 설정하세요.');
  const response = await fetch('http://127.0.0.1:3001/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: 'auto', messages: [{ role: 'user', content: '한국어로 한 문장만 인사해 주세요.' }] }),
    signal: AbortSignal.timeout(60000),
    redirect: 'error',
  }).catch(error => { throw new Error(`FreeLLMAPI 서버 연결 실패: ${error.cause?.code || error.name}. 같은 Codespace에서 3001번 서버가 실행 중인지 확인하세요.`); });
  if (!response.ok) throw new Error(`FreeLLMAPI 요청 실패 (HTTP ${response.status}). 통합 키와 Keys 화면의 공급자 설정을 확인하세요.`);
  const data = await response.json();
  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error('응답에 표시할 텍스트가 없습니다.');
  console.log('FreeLLMAPI 연결 성공:', text);
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
