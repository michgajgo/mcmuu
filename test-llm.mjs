// Node.js 18+: node test-llm.mjs
async function main() {
  const key = process.env.GROQ_API_KEY?.trim();
  if (!key) throw new Error('GROQ_API_KEY가 없습니다. GitHub Codespaces Secret에 등록하고 코드스페이스를 다시 시작하세요.');
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'openai/gpt-oss-20b',
      messages: [{ role: 'user', content: 'API 연결 테스트입니다. 한국어로 짧게 인사해 주세요.' }],
      max_completion_tokens: 512,
    }),
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) {
    const hints = {401: 'API 키가 유효한지 확인하세요.', 403: '키와 프로젝트 권한을 확인하세요.', 429: '요청 한도를 확인하세요.'};
    throw new Error(`Groq 요청 실패 (${response.status}): ${hints[response.status] ?? 'Groq 콘솔에서 모델과 계정 상태를 확인하세요.'}`);
  }
  const data = await response.json();
  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error('API 응답은 받았지만 출력할 텍스트가 없습니다.');
  console.log('LLM 연결 성공:', text);
}
main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
