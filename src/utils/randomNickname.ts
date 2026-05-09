const adjectives = [
  '따뜻한', '시원한', '느긋한', '활발한', '조용한',
  '맑은', '포근한', '산뜻한', '행복한', '여유로운',
  '반짝이는', '고요한', '부드러운', '신선한', '평화로운',
]
const nouns = [
  '산책자', '나무', '바람', '햇살', '이슬',
  '잔디', '새벽', '오후', '구름', '그늘',
  '벤치', '연못', '분수', '꽃잎', '길손',
]

export function generateRandomNickname(): string {
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)]
  const noun = nouns[Math.floor(Math.random() * nouns.length)]
  const num = Math.floor(Math.random() * 100)
  return `${adj}${noun}${num}`
}
