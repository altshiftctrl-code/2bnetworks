const SERVICES = [
  {
    icon: '🏗️',
    name: 'まるっと建設',
    desc: '小規模建設会社向けに、毎月の書類仕事を楽にする道具と読み物を提供するサービス。銀行・カード明細を入れるだけで工事ごとの原価が見える『まるっと原価表』、工事写真を台帳にまとめる『まるっと写真台帳』、作業員名簿を提出前にチェックする『まるっと安全書類』と、デジタル化の始め方をまとめた『AI導入まるわかりガイド』を、ココナラで提供します。',
    status: 'live',
    href: '/marutto'
  },
  {
    icon: '🏠',
    name: 'まるっと管理',
    desc: '小規模な賃貸管理会社向けに、毎月の管理業務を楽にするサービス。銀行の入金CSVと契約台帳を突き合わせて未入金・金額違いに印をつける『まるっと家賃表』、苦情・修繕などの対応を記録して報告の材料をそろえる『まるっと対応記録』と、両方をまとめた『まるっと月次セット』を、ココナラで提供中です。敷金精算の下書きを作る『まるっと精算チェック』などは準備中です。',
    status: 'live',
    href: '/marutto-kanri',
    theme: 'theme-kanri'
  },
  {
    icon: '🤖',
    name: 'AIツール情報の発信',
    desc: 'X（@aitoolmedia）で、AIツールの使い方や検証結果を発信しています。実際に使って測った数字をもとに、仕事に効くAI活用を分かりやすく届けます。',
    status: 'live',
    href: 'https://x.com/aitoolmedia'
  },
  {
    icon: '📈',
    name: 'Sector Nexus',
    desc: 'セクター分析を軸にしたトレード支援アプリ。市場の流れを可視化し、投資判断をサポートします。リアルタイムデータをもとに、自分だけの分析環境を構築できます。',
    status: 'dev',
    href: '#'
  },
  {
    icon: '🎵',
    name: 'Sound Studio',
    desc: '誰でも直感的に音楽制作を楽しめるWebアプリ。作曲・編曲からシェアまでをワンストップで。専門知識がなくても、アイデアをすぐに形にできます。',
    status: 'dev',
    href: '#'
  },
  {
    icon: '📚',
    name: 'Book Store',
    desc: '厳選された書籍をオンラインで購入できるブックストア。技術書・ビジネス書を中心に、知識を深めるための一冊を見つけられます。',
    status: 'dev',
    href: '#'
  }
];

const BADGE_LABELS = { dev: 'In Development', live: '運用中', soon: '近日公開' };

function renderServices(containerId, { placeholder = false } = {}) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = SERVICES.map(s => `
    <a class="service-card${s.theme ? ' ' + s.theme : ''}" href="${s.href}">
      <div class="service-icon">${s.icon}</div>
      <div class="service-name">${s.name}</div>
      <p class="service-desc">${s.desc}</p>
      <span class="badge badge-${s.status}">${BADGE_LABELS[s.status]}</span>
    </a>`).join('') + (placeholder ? `
    <div class="service-card placeholder">
      <span style="font-size:22px;">＋</span>
      <span>More coming soon</span>
    </div>` : '');
}
