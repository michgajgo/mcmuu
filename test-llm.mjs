// Node.js 18+: node test-llm.mjs
async function main() {
  const key = process.env.BAZE_API_KEY?.trim();
  if (!key) throw new Error('BAZE_API_KEY가 없습니다. Codespaces Secret에 등록하고 코드스페이스를 다시 시작하세요.');
  const response = await fetch('https://api.baze.co/v1/gateway/claude/v1/messages/', {
    method: 'POST',
    headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: 'claude-sonnet-5', max_tokens: 64, messages: [{ role: 'user', content: '한국어로 한 문장만 인사해 주세요.' }] }),
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) {
    const hints = {401: 'API 키를 확인하세요.', 402: '크레딧 잔액을 확인하세요.', 403: 'API 키의 권한을 확인하세요.', 429: '요청 한도를 확인하세요.'};
    throw new Error(`BAZE 요청 실패 (${response.status}): ${hints[response.status] ?? 'API Gateway에서 모델과 계정 상태를 확인하세요.'}`);
  }
  const data = await response.json();
  const text = data.content?.filter(part => part.type === 'text').map(part => part.text).join('').trim();
  if (!text) throw new Error('응답은 받았지만 출력할 텍스트가 없습니다.');
  console.log('BAZE 연결 성공:', text);
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
