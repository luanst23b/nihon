export interface UniversalDictionaryExample {
  jp: string;
  reading: string;
  vi: string;
}

export interface UniversalDictionaryEntry {
  query: string;
  found: boolean;
  source: 'ai-gemini' | 'rule-curated' | 'morphological-analyzer';
  kind: 'VOCAB' | 'GRAMMAR' | 'KANJI' | 'PHRASE';
  headword: string;
  reading: string;
  romaji: string;
  sinoVi: string;
  jlptLevel: string;
  posOrCategory: string;
  meaningVi: string;
  structure: string;
  inflectionNote: string;
  explanationVi: string;
  conjugationSeed: string;
  examples: UniversalDictionaryExample[];
}

export const CURATED_EXTRA_ENTRIES: Record<
  string,
  Omit<UniversalDictionaryEntry, 'query' | 'found' | 'source'>
> = {
  ざるを得ない: {
    kind: 'GRAMMAR',
    headword: '〜ざるを得ない',
    reading: '〜ざるをえない',
    romaji: '~zaru o enai',
    sinoVi: '',
    jlptLevel: 'N2',
    posOrCategory: 'Ngữ pháp N2 · Văn viết / Trang trọng',
    meaningVi: 'Đành phải làm... / Không thể không làm...',
    structure: 'V(ない) bỏ ない + ざるを得ない (Lưu ý: する → せざるを得ない)',
    inflectionNote: 'Biến thể cổ của phủ định ず + を得ない',
    explanationVi:
      'Diễn tả tình huống dù bản thân không muốn nhưng vì hoàn cảnh bắt buộc hoặc trách nhiệm nên đành phải làm. Thường dùng trong báo cáo, tin tức và ngữ cảnh trang trọng.',
    conjugationSeed: '',
    examples: [
      {
        jp: '台風のため、イベントを中止せざるを得ない。',
        reading: 'たいふうのため、イベントをちゅうしせざるをえない。',
        vi: 'Vì bão nên đành phải hủy sự kiện.',
      },
      {
        jp: '予算が足りないので、計画を見直さざるを得なかった。',
        reading: 'よさんがたりないので、けいかくをみなおさざるをえなかった。',
        vi: 'Vì thiếu ngân sách nên chúng tôi buộc phải xem xét lại kế hoạch.',
      },
    ],
  },
  わけにはいかない: {
    kind: 'GRAMMAR',
    headword: '〜わけにはいかない',
    reading: '〜わけにはいかない',
    romaji: '~wake ni wa ikanai',
    sinoVi: '',
    jlptLevel: 'N2',
    posOrCategory: 'Ngữ pháp N2 · Chuẩn mực xã hội',
    meaningVi:
      'Không thể làm... (vì đạo lý, trách nhiệm hoặc hoàn cảnh không cho phép)',
    structure: 'V(る) / V(ない) + わけにはいかない (〜わけにもいかない)',
    inflectionNote:
      'Phủ định hợp thành: わけにはいかない / わけではない (không hẳn là)',
    explanationVi:
      'Dùng khi bản thân muốn (hoặc về lý thuyết có thể làm) nhưng xét theo quy tắc xã hội, lời hứa hay tâm lý thì không thể làm được. Không dùng cho bất khả kháng vật lý.',
    conjugationSeed: '',
    examples: [
      {
        jp: '明日大切な試験があるので、今日休むわけにはいかない。',
        reading:
          'あしたたいせつなしけんがあるので、きょうやすむわけにはいかない。',
        vi: 'Mai có kỳ thi quan trọng nên hôm nay không thể nghỉ học được.',
      },
    ],
  },
  どころではない: {
    kind: 'GRAMMAR',
    headword: '〜どころではない',
    reading: '〜どころではない',
    romaji: '~dokoro de wa nai',
    sinoVi: '',
    jlptLevel: 'N2',
    posOrCategory: 'Ngữ pháp N2 · Nhấn mạnh tình huống',
    meaningVi: 'Chẳng phải lúc để... / Còn tâm trạng đâu mà...',
    structure: 'Danh từ / V(る) / V(ている) + どころではない',
    inflectionNote: 'Văn nói có thể dùng 〜どころじゃない',
    explanationVi:
      'Nhấn mạnh tình trạng hiện tại quá bận rộn, nguy cấp hoặc căng thẳng đến mức hoàn toàn không thể làm hay nghĩ tới việc X được.',
    conjugationSeed: '',
    examples: [
      {
        jp: '仕事が忙しすぎて、花見どころではない。',
        reading: 'しごとがいそがしすぎて、はなみどころではない。',
        vi: 'Công việc bận quá mức, còn tâm trạng đâu mà đi ngắm hoa anh đào.',
      },
    ],
  },
  てばかりいる: {
    kind: 'GRAMMAR',
    headword: '〜てばかりいる',
    reading: '〜てばかりいる',
    romaji: '~te bakari iru',
    sinoVi: '',
    jlptLevel: 'N3',
    posOrCategory: 'Ngữ pháp N3 · Phàn nàn thói quen',
    meaningVi: 'Suốt ngày chỉ toàn làm... / Cứ lặp đi lặp lại...',
    structure: 'V(て) + ばかりいる / Danh từ + ばかり + V',
    inflectionNote: 'Dạng rút gọn thân mật: 〜てばっかりいる',
    explanationVi:
      'Thường mang sắc thái chê trách nhẹ hoặc không hài lòng khi ai đó cứ lặp đi lặp lại một hành động nào đó thay vì làm việc khác cần thiết hơn.',
    conjugationSeed: '',
    examples: [
      {
        jp: '弟は毎日ゲームをしてばかりいる。',
        reading: 'おとうとはまいにちゲームをしてばかりいる。',
        vi: 'Em trai tôi ngày nào cũng chỉ toàn chơi game.',
      },
    ],
  },
  コスパ: {
    kind: 'VOCAB',
    headword: 'コスパ (コストパフォーマンス)',
    reading: 'こすぱ',
    romaji: 'kosupa',
    sinoVi: '',
    jlptLevel: 'Mở rộng',
    posOrCategory: 'Danh từ · Tiếng Nhật hiện đại',
    meaningVi:
      'Hiệu năng trên giá thành / Đáng đồng tiền bát gạo (Cost Performance)',
    structure: 'コスパがいい (rẻ mà chất lượng) / コスパが悪い',
    inflectionNote: 'Từ viết tắt của コストパフォーマンス',
    explanationVi:
      'Từ cực kỳ phổ biến trong đời sống, review đồ ăn/đồ công nghệ ở Nhật Bản, dùng để khen sản phẩm hoặc dịch vụ có giá hợp lý so với giá trị nhận lại.',
    conjugationSeed: '',
    examples: [
      {
        jp: 'この定食屋は安くて美味しいから、コスパが最高だ。',
        reading: 'このていしょくやはやすくておいしいから、コスパがさいこうだ。',
        vi: 'Quán cơm phần này vừa rẻ vừa ngon nên quá đáng đồng tiền.',
      },
    ],
  },
  推し活: {
    kind: 'VOCAB',
    headword: '推し活',
    reading: 'おしかつ',
    romaji: 'oshikatsu',
    sinoVi: 'THÔI HOẠT',
    jlptLevel: 'Mở rộng',
    posOrCategory: 'Danh từ · Văn hóa trẻ Nhật Bản',
    meaningVi: 'Hoạt động ủng hộ thần tượng / nhân vật yêu thích ("đu idol")',
    structure: '推し (idol/nhân vật mình đẩy) + 活 (hoạt động)',
    inflectionNote: 'Xuất phát từ động từ 推す (おす: tiến cử, ủng hộ)',
    explanationVi:
      'Chỉ các hoạt động như đi concert, sưu tập goods, đến quán cafe collab để ủng hộ thần tượng, diễn viên lồng tiếng hoặc nhân vật anime yêu thích.',
    conjugationSeed: '推す',
    examples: [
      {
        jp: '週末は友達と一緒に推し活を楽しみます。',
        reading: 'しゅうまつはともだちといっしょにおしかつをたのしみます。',
        vi: 'Cuối tuần tôi tận hưởng hoạt động ủng hộ idol cùng bạn bè.',
      },
    ],
  },
  忖度: {
    kind: 'VOCAB',
    headword: '忖度',
    reading: 'そんたく',
    romaji: 'sontaku',
    sinoVi: 'THỐN ĐỘ',
    jlptLevel: 'N1',
    posOrCategory: 'Danh từ / Động từ する · Xã hội & Công sở',
    meaningVi:
      'Đoán ý làm theo (thường là đoán ý cấp trên mà không cần nói thẳng)',
    structure: '忖度する / 忖度が働く',
    inflectionNote: 'Danh động từ nhóm III (する)',
    explanationVi:
      'Khái niệm văn hóa công sở nổi tiếng tại Nhật: tự suy đoán mong muốn hoặc tâm tư của người khác (nhất là cấp trên) rồi hành động chiều theo trước khi họ yêu cầu.',
    conjugationSeed: '忖度する',
    examples: [
      {
        jp: '上司の気持ちを忖度して資料を作り直した。',
        reading: 'じょうしのきもちをそんたくしてしりょうをつくりなおした。',
        vi: 'Đoán ý sếp nên tôi đã làm lại bộ tài liệu.',
      },
    ],
  },
};
