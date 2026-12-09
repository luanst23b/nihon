import { ExerciseType, JlptLevel } from '@prisma/client';
import type { CurriculumLessonSeed } from './types';

export const N1_LESSONS_71_80: CurriculumLessonSeed[] = [
  {
    level: JlptLevel.N1,
    order: 71,
    slug: 'n1-bai-71-khoi-phat-tuc-thoi-n1',
    title: 'Bài 71 · Nối tiếp Tức thời & Văn chương N1',
    summary:
      'Làm chủ 4 cấu trúc diễn tả hai hành động sát nhau đến mức gần như không có độ trễ trong văn học và báo chí JLPT N1: ～が早いか, ～や否や, ～なり và ～そばから.',
    isPro: true,
    objectives: [
      'Phân biệt ～が早いか / ～や否や (vừa X là ngay tức khắc Y) với sắc thái ngữ pháp N2',
      'Sử dụng ～なり (vừa làm X xong lập tức làm hành động bất thường Y) và ～そばから (hễ cứ làm X lại bị Y ngay)',
      'Nắm 15 từ vựng văn chương, diễn biến tâm lý và nhịp độ cao cấp N1',
    ],
    cultureTip:
      'Trình độ N1 đề cao độ tinh tế văn phong: người Nhật dùng ～そばから để than phiền hóm hỉnh như 「覚えるそばから忘れる」 ("Hễ học tới đâu quên sạch tới đó").',
    dialogue: [
      {
        speaker: 'Tác giả',
        gender: 'male',
        segments: [
          { text: '彼は' },
          { text: '帰宅', reading: 'きたく' },
          { text: 'するや' },
          { text: '否', reading: 'いな' },
          { text: 'や、服も着替えずにパソコンを開いた。' },
        ],
        romaji: 'Kare wa kitaku suru ya ina ya, fuku mo kigaezu ni pasokon o hiraita.',
        meaningVi: 'Anh ấy vừa bước chân về đến nhà là chưa kịp thay đồ đã mở ngay máy tính.',
      },
    ],
    vocabulary: [
      { word: '帰宅', reading: 'きたく', romaji: 'kitaku', sinoVi: 'QUI TRẠCH', meaningVi: 'Về nhà', exampleJp: '帰宅するや否や寝てしまった。', exampleVi: 'Vừa về đến nhà đã lăn ra ngủ.' },
      { word: '片端から', reading: 'かたはしから', romaji: 'katahashi kara', sinoVi: 'PHIẾN ĐOAN', meaningVi: 'Lần lượt từ đầu đến cuối', exampleJp: '片端から本を読んでいった。', exampleVi: 'Đọc hết cuốn này tới cuốn khác từ đầu chí cuối.' },
      { word: '立ち上がる', reading: 'たちあがる', romaji: 'tachiagaru', sinoVi: 'LẬP THƯỢNG', meaningVi: 'Đứng bật dậy', exampleJp: 'ベルが鳴るが早いか立ち上がった。', exampleVi: 'Chuông vừa reo là đứng bật dậy ngay.' },
      { word: '無言', reading: 'むごん', romaji: 'mugon', sinoVi: 'VÔ NGÔN', meaningVi: 'Im lặng không nói', exampleJp: '顔を見るなり無言で立ち去った。', exampleVi: 'Vừa nhìn thấy mặt đã lặng lẽ bỏ đi.' },
      { word: '絶句', reading: 'ぜっく', romaji: 'zekku', sinoVi: 'TUYỆT CÚ', meaningVi: 'Cứng họng không nói nên lời', exampleJp: 'その通知を見るなり絶句した。', exampleVi: 'Vừa nhìn thấy thông báo đã sững sờ không nói nên lời.' },
      { word: '片付ける', reading: 'かたづける', romaji: 'katazukeru', sinoVi: 'PHIẾN PHÓ', meaningVi: 'Dọn dẹp', exampleJp: '片付けるそばから子どもが散らかす。', exampleVi: 'Vừa dọn xong bọn trẻ lại bày bừa ngay.' },
      { word: 'メモ', reading: 'めも', romaji: 'memo', sinoVi: 'GHI CHÚ', meaningVi: 'Ghi chép', exampleJp: '話を聞くそばから忘れてしまう。', exampleVi: 'Nghe xong đến đâu là quên ngay đến đó.' },
      { word: '飛びつく', reading: 'とびつく', romaji: 'tobitsuku', sinoVi: 'PHI PHÓ', meaningVi: 'Nhảy bổ vào', exampleJp: 'セールと聞くや否や飛びついた。', exampleVi: 'Vừa nghe nói giảm giá là lao vào ngay.' },
      { word: '気配', reading: 'けはい', romaji: 'kehai', sinoVi: 'KHÍ PHỐI', meaningVi: 'Dấu hiệu, cảm giác hiện diện', exampleJp: '人の気配を感じるなり逃げ出した。', exampleVi: 'Vừa cảm nhận có bóng người liền bỏ chạy.' },
      { word: '即座に', reading: 'そくざに', romaji: 'sokuza ni', sinoVi: 'TỨC TỌA', meaningVi: 'Ngay lập tức', exampleJp: '質問を受けるなり即座に答えた。', exampleVi: 'Vừa nhận câu hỏi đã trả lời ngay.' },
      { word: '一斉に', reading: 'いっせいに', romaji: 'issei ni', sinoVi: 'NHẤT TỀ', meaningVi: 'Đồng loạt', exampleJp: '号令がかかるが早いか一斉に走り出した。', exampleVi: 'Hiệu lệnh vừa vang lên cả đoàn đồng loạt chạy.' },
      { word: '散らかす', reading: 'ちらかす', romaji: 'chirakasu', sinoVi: 'TÁN', meaningVi: 'Bày bừa', exampleJp: '掃除するそばから散らかされる。', exampleVi: 'Dọn đến đâu bị bày bừa đến đó.' },
      { word: '振り向く', reading: 'ふりむく', romaji: 'furimuku', sinoVi: 'CHẤN HƯỚNG', meaningVi: 'Ngoái đầu lại', exampleJp: '名前を呼ばれるなり振り向いた。', exampleVi: 'Vừa nghe gọi tên liền ngoái đầu lại.' },
      { word: '発車', reading: 'はっしゃ', romaji: 'hassha', sinoVi: 'PHÁT XA', meaningVi: 'Xe/Tàu khởi hành', exampleJp: 'ドアが閉まるや否や発車した。', exampleVi: 'Cửa vừa đóng sập là tàu chạy ngay.' },
      { word: '書き留める', reading: 'かきとめる', romaji: 'kakitomeru', sinoVi: 'THƯ LƯU', meaningVi: 'Ghi chép lại', exampleJp: '思いつくそばから書き留めておく。', exampleVi: 'Nghĩ ra ý nào là ghi lại ngay ý đó.' },
    ],
    grammar: [
      {
        pattern: '〜が早いか / 〜や否や（やいなや）',
        meaningVi: 'Vừa mới V1 xong là ngay lập tức V2 xảy ra (văn viết)',
        structure: 'Vる / Vた + が早いか | Vる + や否や',
        explanation:
          'Bản chất: Hai cấu trúc cấp N1 chỉ sự nối tiếp gần như tức thời. Không dùng với ý chí/mệnh lệnh ở vế sau (giống とたん nhưng trang trọng hơn nhiều).',
        examples: [
          { jp: '終業のチャイムが鳴るが早いか、社員たちは帰り始めた。', vi: 'Chuông tan làm vừa dứt là nhân viên lập tức ra về.' },
          { jp: '空が暗くなるや否や、激しい雷が鳴り響いた。', vi: 'Bầu trời vừa tối sầm lại thì tiếng sấm dữ dội vang lên.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn cặp chính xác N1: 試験終了の合図が聞こえる（　）、ペンを置いた。',
            options: ['や否や', 'そばから', 'とはいえ', 'ながらも'],
            correctAnswer: 'や否や',
            explanation: 'Vừa nghe hiệu lệnh kết thúc liền đặt bút -> Vる + や否や.',
          },
        ],
      },
      {
        pattern: '〜なり',
        meaningVi: 'Vừa mới V1 lập tức V2 (chỉ cùng một chủ ngữ, vế sau thường gây ngạc nhiên)',
        structure: 'Vる + なり',
        explanation:
          'Bản chất: Chỉ dùng khi HAI VẾ CÙNG MỘT CHỦ NGỮ. Vế 2 thường là hành động đột ngột, bất ngờ.',
        examples: [
          { jp: '彼は席に着くなり、いきなり泣き出した。', vi: 'Anh ấy vừa ngồi vào chỗ là đột nhiên òa khóc.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền mẫu cùng chủ ngữ hành động bất ngờ: 部屋に（　）、鍵をかけてしまった。',
            options: ['入るなり', '入るそばから', '入ったとはいえ', '入りつつも'],
            correctAnswer: '入るなり',
            explanation: 'Vừa vào phòng liền khóa trái cửa (cùng chủ ngữ) -> Vる + なり.',
          },
        ],
      },
      {
        pattern: '〜そばから',
        meaningVi: 'Hễ cứ vừa làm V1 xong là lại bị V2 lặp lại ngay (thường là việc bực mình)',
        structure: 'Vる / Vた + そばから',
        explanation:
          'Bản chất: Diễn tả một vòng lặp vô ích cứ làm xong lại hỏng/quên/mất ngay tức thì.',
        examples: [
          { jp: 'せっかく覚えたそばから、新しい単語を忘れてしまう。', vi: 'Khổ công nhớ được tới đâu là quên sạch từ mới tới đó.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: 庭の落ち葉を（　）、風でまた散ってくる。',
            options: ['掃くそばから', '掃くなり', '掃くや否や', '掃くにつれ'],
            correctAnswer: '掃くそばから',
            explanation: 'Vừa quét lá xong lại bị gió thổi bay đầy sân (lặp lại) -> そばから.',
          },
        ],
      },
      {
        pattern: '〜にしたところで / 〜としたところで',
        meaningVi: 'Ngay cả đứng từ góc độ X đi chăng nữa thì cũng...',
        structure: 'N / V(thông thường) + にしたところで',
        explanation:
          'Bản chất: Nhấn mạnh ngay cả người trong cuộc hay trường hợp thuận lợi nhất đi nữa cũng không tránh khỏi kết cục tương tự.',
        examples: [
          { jp: 'プロの選手にしたところで、緊張することはある。', vi: 'Ngay cả vận động viên chuyên nghiệp đi chăng nữa cũng có lúc căng thẳng.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án chuẩn N1: ベテラン（　）、この難問は解けないだろう。',
            options: ['にしたところで', 'をよそに', 'そばから', 'なり'],
            correctAnswer: 'にしたところで',
            explanation: 'Ngay cả chuyên gia lâu năm cũng khó giải được -> にしたところで.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N1,
    order: 72,
    slug: 'n1-bai-72-nhuong-bo-van-chuong-n1',
    title: 'Bài 72 · Nhượng bộ Văn chương & Hạn chế N1',
    summary:
      'Làm chủ văn phong nhượng bộ N1: ～とはいえ, ～といえども, ～ものを và phân biệt với sắc thái N2.',
    isPro: true,
    objectives: [
      'Diễn đạt sự công nhận nhẹ nhàng rồi phản biện thực tế bằng ～とはいえ',
      'Dùng đúng văn phong cổ điển, cứng cáp của ～といえども ("Dẫu cho là...")',
      'Bộc lộ cảm xúc tiếc nuối, trách nhẹ sâu sắc với ～ものを',
    ],
    cultureTip:
      'Trong diễn thuyết trang trọng, cặp câu 「いくら親しい間柄といえども、礼儀は守るべきだ」 thể hiện trình độ Nhật ngữ uyên bác chuẩn N1.',
    dialogue: [
      {
        speaker: 'Senpai',
        gender: 'male',
        segments: [
          { text: '春になったとはいえ、まだ朝夕の' },
          { text: '冷え込み', reading: 'ひえこみ' },
          { text: 'が' },
          { text: '厳', reading: 'きび' },
          { text: 'しいですね。' },
        ],
        romaji: 'Haru ni natta to wa ie, mada asayuu no hiekomi ga kibishii desu ne.',
        meaningVi: 'Tuy nói là đã sang xuân nhưng sáng tối vẫn còn rét buốt ghê.',
      },
    ],
    vocabulary: [
      { word: '冷え込み', reading: 'ひえこみ', romaji: 'hiekomi', sinoVi: 'LÃNH NHẬP', meaningVi: 'Sự rét buốt xuống nhiệt', exampleJp: '4月とはいえ今朝の冷え込みは激しい。', exampleVi: 'Dù là tháng 4 nhưng sáng nay vẫn rét đậm.' },
      { word: '例外', reading: 'れいがい', romaji: 'reigai', sinoVi: 'LỆ NGOẠI', meaningVi: 'Ngoại lệ', exampleJp: '社長といえどもルールに例外はない。', exampleVi: 'Dẫu là giám đốc thì quy tắc cũng không ngoại lệ.' },
      { word: '間柄', reading: 'あいだがら', romaji: 'aidagara', sinoVi: 'GIAN BÍNH', meaningVi: 'Mối quan hệ giữa đôi bên', exampleJp: '親しい間柄といえども遠慮が必要だ。', exampleVi: 'Dù thân thiết đến mấy vẫn cần giữ kẽ.' },
      { word: '名門', reading: 'めいもん', romaji: 'meimon', sinoVi: 'DANH MÔN', meaningVi: 'Danh tiếng lâu đời', exampleJp: '名門校といえども経営が厳しい時代だ。', exampleVi: 'Dẫu là trường danh tiếng thì thời đại này vận hành vẫn khó khăn.' },
      { word: '口出し', reading: 'くちだし', romaji: 'kuchidashi', sinoVi: 'KHẨU XUẤT', meaningVi: 'Can thiệp, xen miệng', exampleJp: '黙っていればいいものを余計な口出しをした。', exampleVi: 'Giá im lặng thì yên chuyện rồi, lại còn xen vào.' },
      { word: '建前', reading: 'たてまえ', romaji: 'tatemae', sinoVi: 'KIẾN TIỀN', meaningVi: 'Lời nói xã giao bề ngoài', exampleJp: '建前とはいえ、一応賛成した。', exampleVi: 'Tuy chỉ là xã giao nhưng tạm thời vẫn tán thành.' },
      { word: '本音', reading: 'ほんね', romaji: 'honne', sinoVi: 'BẢN ÂM', meaningVi: 'Tiếng lòng thật sự', exampleJp: '本音を打ち明けてくれればよかったものを。', exampleVi: 'Giá mà bạn chịu nói thật lòng với tôi thì tốt biết bao.' },
      { word: '素直', reading: 'すなお', romaji: 'sunao', sinoVi: 'TỐ TRỰC', meaningVi: 'Thẳng thắn, thuần hậu', exampleJp: '素直に謝れば許されたものを。', exampleVi: 'Giá mà thành khẩn xin lỗi là được tha thứ rồi.' },
      { word: '達人', reading: 'たつじん', romaji: 'tatsujin', sinoVi: 'ĐẠT NHÂN', meaningVi: 'Bậc thầy, cao thủ', exampleJp: '達人といえどもミスをすることがある。', exampleVi: 'Dẫu là cao thủ cũng có lúc mắc lỗi.' },
      { word: 'わずかな', reading: 'わずかな', romaji: 'wazukana', sinoVi: 'CẬN', meaningVi: 'Ít ỏi, nhỏ nhoi', exampleJp: 'わずかとはいえ収入が増えたのは嬉しい。', exampleVi: 'Tuy ít ỏi nhưng thu nhập tăng cũng đáng mừng.' },
      { word: '慎重', reading: 'しんちょう', romaji: 'shinchou', sinoVi: 'THẬN TRỌNG', meaningVi: 'Thận trọng', exampleJp: '経験者といえども慎重に動くべきだ。', exampleVi: 'Dẫu là người có kinh nghiệm vẫn nên hành động cẩn trọng.' },
      { word: '余計な', reading: 'よけいな', romaji: 'yokeina', sinoVi: 'DƯ KẾ', meaningVi: 'Thừa thãi', exampleJp: '言わなければいいものを余計な一言を言った。', exampleVi: 'Không nói thì hơn lại thêm một câu thừa thãi.' },
      { word: '名ばかり', reading: 'なばかり', romaji: 'na bakari', sinoVi: 'DANH', meaningVi: 'Hữu danh vô thực', exampleJp: 'リーダーとはいえ名ばかりの立場だ。', exampleVi: 'Tuy gọi là trưởng nhóm nhưng chỉ là danh hão.' },
      { word: '譲歩', reading: 'じょうほ', romaji: 'jouho', sinoVi: 'NHƯỢNG BỘ', meaningVi: 'Nhượng bộ', exampleJp: '納得はしていないものの譲歩せざるを得ない。', exampleVi: 'Tuy chưa tâm phục nhưng đành nhượng bộ.' },
      { word: '自覚', reading: 'じかく', romaji: 'jikaku', sinoVi: 'TỰ GIÁC', meaningVi: 'Tự ý thức', exampleJp: '学生といえども社会人としての自覚が必要だ。', exampleVi: 'Dẫu là sinh viên cũng cần có ý thức của người trưởng thành.' },
    ],
    grammar: [
      {
        pattern: '〜とはいえ',
        meaningVi: 'Tuy nói là X nhưng thực tế lại chưa hẳn như vậy',
        structure: 'Thể thông thường / N + とはいえ',
        explanation:
          'Bản chất: Công nhận thực trạng/danh nghĩa vế trước, rồi chỉ ra thực tế hoàn toàn khác kỳ vọng ở vế sau.',
        examples: [
          { jp: '合格したとはいえ、まだ会話力には自信がない。', vi: 'Tuy nói là đã đỗ rồi, nhưng tôi vẫn chưa tự tin vào kỹ năng nói.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án chuẩn N1: 狭い（　）、駅から近くて住みやすい部屋だ。',
            options: ['とはいえ', 'といえども', 'ものを', 'そばから'],
            correctAnswer: 'とはいえ',
            explanation: 'Tuy chật nhưng bù lại tiện ích -> とはいえ.',
          },
        ],
      },
      {
        pattern: '〜といえども',
        meaningVi: 'Cho dù là / Dẫu có là (văn phong hùng biện, trang trọng)',
        structure: 'N / Thể thông thường + といえども',
        explanation:
          'Bản chất: Trang trọng và mạnh mẽ hơn ても / とはいえ. Thường dùng với những đối tượng có quyền thế hoặc trình độ cao (大臣といえども, プロといえども).',
        examples: [
          { jp: 'たとえ社長といえども、法律を破ることは許されない。', vi: 'Dẫu có là giám đốc đi nữa, việc vi phạm pháp luật cũng không thể tha thứ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: いかに優秀なAI（　）、人間の感情を完全に理解するのは難しい。',
            options: ['といえども', 'とはいえ', 'そばから', 'なり'],
            correctAnswer: 'といえども',
            explanation: 'Kết hợp phó từ văn chương いかに ("dù... thế nào đi nữa") -> といえども.',
          },
        ],
      },
      {
        pattern: '〜ものを',
        meaningVi: 'Giá mà... thì đã tốt biết mấy (trách móc nhẹ / tiếc nuối)',
        structure: 'Vば / Vたら + いい・よかった + ものを',
        explanation:
          'Bản chất: Văn phong mềm mại nhưng đầy tiếc nuối của bậc N1 (nhiều khi tương đương ～のに ở vế cuối câu).',
        examples: [
          { jp: '一言相談してくれれば、いくらでも協力したものを。', vi: 'Giá mà cậu bàn với tôi một tiếng thì tôi sẵn sàng giúp hết mình rồi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Diễn tả sự tiếc nuối: 無理をしなければ、病気に（　）。',
            options: ['ならなかったものを', 'なったとはいえ', 'なるところだ', 'なるそばから'],
            correctAnswer: 'ならなかったものを',
            explanation: 'Không làm quá sức thì đã chẳng ốm rồi -> ならなかったものを.',
          },
        ],
      },
      {
        pattern: '〜たところで',
        meaningVi: 'Dẫu có thử làm V đi nữa thì (kết quả cũng vô ích thôi)',
        structure: 'Vた + ところで〜ない',
        explanation:
          'Bản chất: Vế sau mang nghĩa phủ định hoặc vô hiệu (無駄だ, 意味がない, 間に合わない).',
        examples: [
          { jp: '今から急いで走ったところで、最終電車には間に合わない。', vi: 'Giờ có chạy vội đi nữa cũng chẳng kịp chuyến tàu cuối đâu.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: 過去を（　）、時間は戻らない。',
            options: ['後悔したところで', '後悔するそばから', '後悔するなり', '後悔したものの'],
            correctAnswer: '後悔したところで',
            explanation: 'Dù có hối hận cũng không thể quay ngược thời gian -> Vた + ところで.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N1,
    order: 73,
    slug: 'n1-bai-73-bat-kha-khang-n1',
    title: 'Bài 73 · Tuyệt đối, Không ngừng & Bất khả kháng (N1)',
    summary:
      'Làm chủ 4 cấu trúc mạnh mẽ nhất của N1: ～ようがない, ～てやまない, ～ずにはおかない và ～ないではおかない.',
    isPro: true,
    objectives: [
      'Diễn tả sự bó tay hoàn toàn không có phương cách nào bằng ～ようがない',
      'Bộc lộ tâm tình sâu sắc không ngừng với ～てやまない ("ngưỡng mộ / mong mỏi khôn nguôi")',
      'Sử dụng cặp ～ずにはおかない chỉ sự tất yếu làm đối phương xúc động hoặc hành động',
    ],
    cultureTip:
      'Cuối bài diễn văn hoặc thư chúc mừng lễ cưới/khai trương ở Nhật hay dùng câu: 「今後のご発展を願ってやみません」 ("Xin cầu chúc cho sự phát triển không ngừng trong tương lai").',
    dialogue: [
      {
        speaker: 'Đại biểu',
        gender: 'male',
        segments: [
          { text: '皆様のさらなるご' },
          { text: '活躍', reading: 'かつやく' },
          { text: 'を' },
          { text: '期待', reading: 'きたい' },
          { text: 'してやみません。' },
        ],
        romaji: 'Minasama no saru naru gokatsuyaku o kitai shite yamimasen.',
        meaningVi: 'Tôi luôn đặt niềm kỳ vọng không ngừng vào sự tỏa sáng sắp tới của quý vị.',
      },
    ],
    vocabulary: [
      { word: '期待', reading: 'きたい', romaji: 'kitai', sinoVi: 'KỲ ĐÃI', meaningVi: 'Kỳ vọng', exampleJp: '成功を期待してやまない。', exampleVi: 'Kỳ vọng thành công khôn nguôi.' },
      { word: '尊敬', reading: 'そんけい', romaji: 'sonkei', sinoVi: 'TÔN KÍNH', meaningVi: 'Tôn kính', exampleJp: '彼女の勇気を尊敬してやまない。', exampleVi: 'Vô cùng khâm phục lòng dũng cảm của cô ấy.' },
      { word: '救い', reading: 'すくい', romaji: 'sukui', sinoVi: 'CỨU', meaningVi: 'Sự cứu giúp', exampleJp: 'ここまで来たら救いようがない。', exampleVi: 'Đến nước này rồi thì hết cách cứu.' },
      { word: '感動', reading: 'かんどう', romaji: 'kandou', sinoVi: 'CẢM ĐỘNG', meaningVi: 'Cảm động', exampleJp: 'その映画は見る者を感動させずにはおかない。', exampleVi: 'Bộ phim chắc chắn làm người xem phải xúc động.' },
      { word: '証拠', reading: 'しょうこ', romaji: 'shouko', sinoVi: 'CHỨNG CỨ', meaningVi: 'Chứng cứ', exampleJp: '証拠がなければ証明しようがない。', exampleVi: 'Không có bằng chứng thì chẳng có cách nào chứng minh.' },
      { word: '納得', reading: 'なっとく', romaji: 'nattoku', sinoVi: 'NẠP ĐẮC', meaningVi: 'Thuyết phục', exampleJp: 'これでは納得しようがない。', exampleVi: 'Thế này thì chẳng cách nào chấp nhận nổi.' },
      { word: '笑顔', reading: 'えがお', romaji: 'egao', sinoVi: 'TIẾU NHAN', meaningVi: 'Nụ cười', exampleJp: '赤ちゃんの可愛さは誰をも笑顔にせずにはおかない。', exampleVi: 'Sự đáng yêu của em bé khiến ai cũng phải mỉm cười.' },
      { word: '慰める', reading: 'なぐさめる', romaji: 'nagusameru', sinoVi: 'ÚY', meaningVi: 'An ủi', exampleJp: 'かけようのないほどの悲しみ。', exampleVi: 'Nỗi buồn chẳng lời nào an ủi được.' },
      { word: '平和', reading: 'へいわ', romaji: 'heiwa', sinoVi: 'BÌNH HÒA', meaningVi: 'Hòa bình', exampleJp: '世界の平和を願ってやまない。', exampleVi: 'Khắc khoải cầu mong hòa bình thế giới.' },
      { word: '弁明', reading: 'べんめい', romaji: 'benmei', sinoVi: 'BIỆN MINH', meaningVi: 'Biện minh', exampleJp: '明白なミスなので弁明のしようがない。', exampleVi: 'Lỗi rành rành rồi nên chẳng còn đường biện minh.' },
      { word: '徹底', reading: 'てってい', romaji: 'tettei', sinoVi: 'TRIỆT ĐỂ', meaningVi: 'Triệt để', exampleJp: '真相を突き止めずにはおかない。', exampleVi: 'Quyết không dừng lại nếu chưa tìm ra chân tướng.' },
      { word: '感嘆', reading: 'かんたん', romaji: 'kantan', sinoVi: 'CẢM THÁN', meaningVi: 'Kinh ngạc thán phục', exampleJp: '見事な技術は観衆を感嘆させずにはおかない。', exampleVi: 'Kỹ thuật điêu luyện khiến khán giả phải trầm trồ.' },
      { word: '連絡先', reading: 'れんらくさき', romaji: 'renrakusaki', sinoVi: 'LIÊN LẠC TIÊN', meaningVi: 'Thông tin liên hệ', exampleJp: '番号がわからなければ連絡しようがない。', exampleVi: 'Không biết số thì đành chịu không liên hệ được.' },
      { word: '追求', reading: 'ついきゅう', romaji: 'tsuikyuu', sinoVi: 'TRUY CẦU', meaningVi: 'Theo đuổi đến cùng', exampleJp: '理想を追求してやまない姿勢。', exampleVi: 'Thái độ theo đuổi lý tưởng không ngừng nghỉ.' },
      { word: '魅力的', reading: 'みりょくてき', romaji: 'miryokuteki', sinoVi: 'MỊ LỰC ĐÍCH', meaningVi: 'Cuốn hút', exampleJp: 'その音色は聞く者の心を捉えずにはおかない。', exampleVi: 'Âm sắc đó chắc chắn chinh phục trái tim người nghe.' },
    ],
    grammar: [
      {
        pattern: '〜ようがない / 〜ようもない',
        meaningVi: 'Không có bất kỳ cách nào để làm V / Bó tay toàn tập',
        structure: 'Vます(bỏ ます) + ようがない / ようもない',
        explanation:
          'Bản chất: Diễn tả tình thế hoàn toàn thiếu phương tiện hoặc cách thức để thực hiện (ví dụ: 直しようがない không thể sửa được nữa).',
        examples: [
          { jp: '住所も電話番号も知らなければ、連絡のしようがない。', vi: 'Không biết địa chỉ lẫn số điện thoại thì chẳng có cách nào liên lạc cả.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền mẫu phù hợp: こんなに壊れてしまっては、もう（　）。',
            options: ['直しようがない', '直してやまない', '直さずにはおかない', '直したものだ'],
            correctAnswer: '直しようがない',
            explanation: 'Hỏng nặng đến mức không có cách nào sửa -> 直しようがない.',
          },
        ],
      },
      {
        pattern: '〜てやまない',
        meaningVi: 'Vô cùng / Luôn luôn... khôn nguôi (tình cảm sâu sắc)',
        structure: 'Vて + やまない',
        explanation:
          'Bản chất: Động từ thường là cảm xúc/mong muốn cao đẹp như 願う, 祈る, 愛する, 尊敬する, 期待する.',
        examples: [
          { jp: '先生の早いご回復を心から祈ってやみません。', vi: 'Em thành tâm cầu chúc thầy sớm bình phục.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án trang trọng N1: 彼の才能には感心（　）。',
            options: ['してやまない', 'しようがない', 'するそばから', 'するなり'],
            correctAnswer: 'してやまない',
            explanation: 'Khâm phục tài năng không ngớt -> 感心してやまない.',
          },
        ],
      },
      {
        pattern: '〜ずにはおかない / 〜ないではおかない',
        meaningVi: 'Nhất định sẽ làm cho (ai đó phải... hoặc mình quyết làm cho tới cùng)',
        structure: 'Vない(bỏ ない) + ずにはおかない | する -> せずにはおかない',
        explanation:
          'Bản chất: (1) Một sự vật ấn tượng tự nhiên khiến mọi người phải xúc động; (2) Ý chí mãnh liệt quyết thực hiện bằng được.',
        examples: [
          { jp: 'そのニュースは人々を驚かせずにはおかなかった。', vi: 'Tin tức đó chắc chắn đã làm mọi người phải sững sờ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: 真実を自分の目で（　）。',
            options: ['確かめずにはおかない', '確かめようがない', '確かめてやまない', '確かめるものか'],
            correctAnswer: '確かめずにはおかない',
            explanation: 'Quyết tâm tự kiểm chứng bằng được -> 確かめずにはおかない.',
          },
        ],
      },
      {
        pattern: '〜ないではすまない / 〜ずにはすまない',
        meaningVi: 'Không thể cho qua nếu không làm V (bắt buộc xử lý để kết thúc)',
        structure: 'Vない + ではすまない | Vない + ずにはすまない',
        explanation:
          'Bản chất: Về mặt đạo đức hay pháp luật, việc này buộc phải đền bù, xin lỗi hoặc giải quyết mới yên chuyện.',
        examples: [
          { jp: '人の車を傷つけたのだから、弁償せずにはすまないだろう。', vi: 'Làm trầy xe người khác nên chắc không thể không bồi thường được đâu.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn mẫu nghĩa vụ: これだけのミスをしたら、謝罪（　）。',
            options: ['せずにはすまない', 'してやまない', 'しようがない', 'するまい'],
            correctAnswer: 'せずにはすまない',
            explanation: 'Lỗi lớn thế thì không xin lỗi không xong -> せずにはすまない.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N1,
    order: 74,
    slug: 'n1-bai-74-boi-canh-hoan-canh-n1',
    title: 'Bài 74 · Bối cảnh Sâu xa & Hoàn cảnh Đặc biệt (N1)',
    summary:
      'Làm chủ nhóm ngữ pháp N1 phân tích điều kiện tồn tại và hệ quả hoàn cảnh: ～あっての, ～を余儀なくされる, ～に至って và ～ともなると.',
    isPro: true,
    objectives: [
      'Nhấn mạnh sự tồn tại phụ thuộc nền tảng bằng ～あっての ("Nhờ có A mới có B")',
      'Đọc tin tức doanh nghiệp chuẩn xác với ～を余儀なくされる ("Bị buộc phải...")',
      'Diễn tả bước ngoặt lớn về cấp bậc hay thời kỳ với ～に至って và ～ともなると',
    ],
    cultureTip:
      'Trong triết lý dịch vụ Nhật Bản (Omotenashi), câu 「お客様あっての私どもです」 ("Chúng tôi tồn tại được chính là nhờ có quý khách") là câu tri ân kinh điển.',
    dialogue: [
      {
        speaker: 'CEO',
        gender: 'male',
        segments: [
          { text: 'お客様あっての' },
          { text: '我が社', reading: 'わがしゃ' },
          { text: 'です。' },
          { text: '事業', reading: 'じぎょう' },
          { text: 'の縮小を' },
          { text: '余儀', reading: 'よぎ' },
          { text: 'なくされた時期もありましたが、乗り越えました。' },
        ],
        romaji: 'Okyakusama atte no wagasha desu. Jigyou no shukushou o yogi naku sareta jiki mo arimashita ga, norikoemashita.',
        meaningVi: 'Công ty chúng tôi có được là nhờ có quý khách hàng. Từng có giai đoạn buộc phải thu hẹp kinh doanh, nhưng chúng tôi đã vượt qua.',
      },
    ],
    vocabulary: [
      { word: '縮小', reading: 'しゅくしょう', romaji: 'shukushou', sinoVi: 'SÚC TIỂU', meaningVi: 'Thu hẹp quy mô', exampleJp: '不況で店舗の縮小を余儀なくされた。', exampleVi: 'Do suy thoái nên buộc phải thu hẹp cửa hàng.' },
      { word: '撤退', reading: 'てったい', romaji: 'tettai', sinoVi: 'TRIỆT THOÁI', meaningVi: 'Rút lui (thị trường)', exampleJp: '赤字が続き撤退を余儀なくされる。', exampleVi: 'Lỗ liên tục nên buộc phải rút khỏi thị trường.' },
      { word: '信頼関係', reading: 'しんらいかんけい', romaji: 'shinraikankei', sinoVi: 'TÍN LẠI QUAN HỆ', meaningVi: 'Mối quan hệ tin cậy', exampleJp: '信頼関係あってのパートナーシップだ。', exampleVi: 'Quan hệ đối tác chỉ tồn tại dựa trên sự tin cậy.' },
      { word: '最悪', reading: 'さいあく', romaji: 'saiaku', sinoVi: 'TỐI ÁC', meaningVi: 'Tệ nhất', exampleJp: '最悪の事態に至って初めて気づいた。', exampleVi: 'Đến tận khi rơi vào tình cảnh tệ nhất mới nhận ra.' },
      { word: '重役', reading: 'じゅうやく', romaji: 'juuyaku', sinoVi: 'TRỌNG DỊCH', meaningVi: 'Lãnh đạo cấp cao', exampleJp: '部長ともなると責任の重さが違う。', exampleVi: 'Một khi đã lên tới cấp trưởng phòng thì trọng trách khác hẳn.' },
      { word: '避難生活', reading: 'ひなんせいかつ', romaji: 'hinanseikatsu', sinoVi: 'TỊ NẠN SINH HOẠT', meaningVi: 'Cuộc sống đi sơ tán', exampleJp: '長期の避難生活を余儀なくされた。', exampleVi: 'Bị buộc phải sống cảnh sơ tán dài ngày.' },
      { word: '基盤', reading: 'きばん', romaji: 'kiban', sinoVi: 'CƠ BÀN', meaningVi: 'Nền tảng, cơ sở', exampleJp: '安定した生活あっての挑戦だ。', exampleVi: 'Phải có cuộc sống ổn định làm nền tảng mới thử thách được.' },
      { word: '真相', reading: 'しんそう', romaji: 'shinsou', sinoVi: 'CHÂN TƯỚNG', meaningVi: 'Sự thật, chân tướng', exampleJp: '今に至っても真相は闇の中だ。', exampleVi: 'Đến tận bây giờ chân tướng vẫn trong bóng tối.' },
      { word: '維持', reading: 'いじ', romaji: 'iji', sinoVi: 'DUY TRÌ', meaningVi: 'Duy trì', exampleJp: '健康あっての毎日だと実感する。', exampleVi: 'Cảm nhận sâu sắc rằng mỗi ngày trôi qua là nhờ có sức khỏe.' },
      { word: '延期', reading: 'えんき', romaji: 'enki', sinoVi: 'DIÊN KỲ', meaningVi: 'Hoãn lại', exampleJp: '天候不良により中止を余儀なくされた。', exampleVi: 'Do thời tiết xấu nên đành phải hủy.' },
      { word: '一流', reading: 'いちりゅう', romaji: 'ichiryuu', sinoVi: 'NHẤT LƯU', meaningVi: 'Hàng đầu', exampleJp: '一流の職人ともなると道具へのこだわりが違う。', exampleVi: 'Đã là nghệ nhân hàng đầu thì độ kỹ tính với dụng cụ khác hẳn.' },
      { word: '切羽詰まる', reading: 'せっぱつまる', romaji: 'seppatsumaru', sinoVi: 'THIẾT VŨ', meaningVi: 'Bị dồn vào thế bí', exampleJp: 'いよいよ切羽詰まった状況に至った。', exampleVi: 'Cuối cùng đã đi đến bước đường cùng.' },
      { word: '存続', reading: 'そんぞく', romaji: 'sonzoku', sinoVi: 'TỒN TỤC', meaningVi: 'Tồn tại tiếp tục', exampleJp: '支援者の存在あっての存続だ。', exampleVi: 'Tồn tại được chính là nhờ những người ủng hộ.' },
      { word: '見直し', reading: 'みなおし', romaji: 'minaoshi', sinoVi: 'KIẾN TRỰC', meaningVi: 'Xem xét lại', exampleJp: '計画の抜本的な見直しを余儀なくされた。', exampleVi: 'Buộc phải rà soát lại toàn diện kế hoạch.' },
      { word: '真冬', reading: 'まふゆ', romaji: 'mafuyu', sinoVi: 'CHÂN ĐÔNG', meaningVi: 'Giữa mùa đông', exampleJp: '真冬ともなると北国は雪に閉ざされる。', exampleVi: 'Vào đến giữa đông là vùng bắc phủ kín tuyết.' },
    ],
    grammar: [
      {
        pattern: '〜あっての',
        meaningVi: 'Có được B là nhờ có nền tảng A',
        structure: 'N1 + あっての + N2',
        explanation:
          'Bản chất: Khẳng định nếu không có N1 làm gốc rễ thì N2 tuyệt đối không thể tồn tại.',
        examples: [
          { jp: '家族の支えあっての今日の成功です。', vi: 'Thành công hôm nay có được chính là nhờ sự nâng đỡ của gia đình.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án chuẩn: 基本（　）応用ですから、まずは基礎を固めましょう。',
            options: ['あっての', 'を余儀なくされた', 'に至って', 'ともなると'],
            correctAnswer: 'あっての',
            explanation: 'N1 + あっての + N2 ("Ứng dụng dựa trên nền tảng cơ bản").',
          },
        ],
      },
      {
        pattern: '〜を余儀なくされる（をよぎなくされる）',
        meaningVi: 'Bị hoàn cảnh ép buộc phải làm N (dù không hề muốn)',
        structure: 'N + を余儀なくされる',
        explanation:
          'Bản chất: Văn phong báo chí/kinh tế N1 cho ざるを得ない — hoàn cảnh khách quan đẩy vào thế không còn lựa chọn nào khác.',
        examples: [
          { jp: '感染症の拡大により、大会は延期を余儀なくされた。', vi: 'Do dịch bệnh lan rộng, giải đấu buộc phải hoãn lại.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Báo chí kinh tế: 原材料の高騰により、値上げ（　）。',
            options: ['を余儀なくされた', 'あってのことだ', 'に至った', 'といえども'],
            correctAnswer: 'を余儀なくされた',
            explanation: 'Giá nguyên liệu tăng vọt -> buộc phải tăng giá -> を余儀なくされた.',
          },
        ],
      },
      {
        pattern: '〜に至って（にいたって） / 〜に至るまで',
        meaningVi: 'Đến tận mức/giai đoạn... (rồi mới... / bao gồm tận cả...)',
        structure: 'N / Vる + に至って(は・も)',
        explanation:
          'Bản chất: Đi đến mức độ nghiêm trọng hay bước ngoặt muộn màng; trong khi ～に至るまで mang nghĩa phạm vi sâu rộng tới tận chi tiết nhỏ nhất.',
        examples: [
          { jp: '健康を損なうに至って、ようやく生活を見直した。', vi: 'Đến tận khi tổn hại sức khỏe mới chịu xem xét lại lối sống.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền mẫu phù hợp: ここに（　）、もはや言い訳は通じない。',
            options: ['至っては', 'あっての', 'よそに', 'なり'],
            correctAnswer: '至っては',
            explanation: 'ここに至っては ("Đến nước này rồi thì...").',
          },
        ],
      },
      {
        pattern: '〜ともなると / 〜ともなれば',
        meaningVi: 'Một khi đã đạt tới cấp bậc / thời điểm N thì (khác hẳn thường)',
        structure: 'N / Vる + ともなると',
        explanation:
          'Bản chất: Nhấn mạnh sự thay đổi lớn về trách nhiệm, độ khó hay tính chất khi bước sang vị thế hoặc mùa cao điểm.',
        examples: [
          { jp: '大学受験ともなると、並大抵の努力では通らない。', vi: 'Một khi đã thi đại học thì nỗ lực bình thường không thể đỗ được.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: 国際大会の決勝（　）、緊張感も極限に達する。',
            options: ['ともなると', 'をよそに', 'あっての', 'そばから'],
            correctAnswer: 'ともなると',
            explanation: 'Tới trận chung kết giải quốc tế -> áp lực đạt cực hạn -> ともなると.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N1,
    order: 75,
    slug: 'n1-bai-75-tuong-xung-gia-tri-n1',
    title: 'Bài 75 · Tương xứng, Giá trị & Đánh giá N1',
    summary:
      'Làm chủ cấu trúc bình giá và so sánh cao cấp của N1: ～に値する, ～に足る, ～にもまして và ～ごとき.',
    isPro: true,
    objectives: [
      'Phân biệt ～に値する (xứng đáng được khen/tôn vinh) và ～に足る (đủ tiêu chuẩn để tin/làm)',
      'Nhấn mạnh mức độ vượt trội hơn cả điều vốn đã lớn bằng ～にもまして',
      'Nhận diện sắc thái hạ thấp hoặc khiêm nhường của ～ごとき / ～ごとく',
    ],
    cultureTip:
      'Cụm khiêm nhường cổ điển 「私ごときが申し上げますのも恐縮ですが」(Kẻ hèn mọn như tôi nói ra thật ngại quá nhưng...) thỉnh thoảng vẫn gặp trong văn chương và phim cổ trang.',
    dialogue: [
      {
        speaker: 'Giám khảo',
        gender: 'male',
        segments: [
          { text: '君の' },
          { text: '発想', reading: 'はっそう' },
          { text: 'は' },
          { text: '称賛', reading: 'しょうさん' },
          { text: 'に' },
          { text: '値', reading: 'あたい' },
          { text: 'する。' },
          { text: '昨年', reading: 'さくねん' },
          { text: 'にもまして優れた成果だ。' },
        ],
        romaji: 'Kimi no hassou wa shousan ni atai suru. Sakunen ni mo mashite sugureta seika da.',
        meaningVi: 'Ý tưởng của cậu xứng đáng được tán dương. Đây là thành quả xuất sắc hơn cả năm ngoái.',
      },
    ],
    vocabulary: [
      { word: '称賛', reading: 'しょうさん', romaji: 'shousan', sinoVi: 'XƯNG TÁN', meaningVi: 'Tán dương, khen ngợi', exampleJp: '彼の行動は称賛に値する。', exampleVi: 'Hành động của anh ấy đáng được tán dương.' },
      { word: '信頼', reading: 'しんらい', romaji: 'shinrai', sinoVi: 'TÍN LẠI', meaningVi: 'Tin cậy', exampleJp: '彼は信頼に足る人物だ。', exampleVi: 'Ông ấy là người đủ tư cách để tin tưởng.' },
      { word: '注目', reading: 'ちゅうもく', romaji: 'chuumoku', sinoVi: 'CHÚ MỤC', meaningVi: 'Chú ý, thu hút quan tâm', exampleJp: '注目に値する新しい発見だ。', exampleVi: 'Đây là phát hiện mới đáng chú ý.' },
      { word: '誇る', reading: 'ほこる', romaji: 'hokoru', sinoVi: 'KHOA', meaningVi: 'Tự hào', exampleJp: '世界に誇るに足る伝統文化。', exampleVi: 'Văn hóa truyền thống xứng đáng tự hào với thế giới.' },
      { word: '未熟', reading: 'みじゅく', romaji: 'mijuku', sinoVi: 'VỊ THỤC', meaningVi: 'Non nớt, chưa chín', exampleJp: '私ごとき未熟者がお役に立てるでしょうか。', exampleVi: 'Kẻ non nớt như tôi liệu có giúp ích được gì không.' },
      { word: '尊敬', reading: 'そんけい', romaji: 'sonkei', sinoVi: 'TÔN KÍNH', meaningVi: 'Tôn kính', exampleJp: '尊敬に値する生き方を貫いた。', exampleVi: 'Kiên định lối sống đáng kính.' },
      { word: '満足', reading: 'まんぞく', romaji: 'manzoku', sinoVi: 'MÃN TÚC', meaningVi: 'Thỏa mãn', exampleJp: '取るに足らない小さなミス。', exampleVi: 'Lỗi nhỏ không đáng bận tâm.' },
      { word: '熱意', reading: 'ねつい', romaji: 'netsui', sinoVi: 'NHIỆT Ý', meaningVi: 'Nhiệt huyết', exampleJp: '以前にもまして仕事への熱意が高まった。', exampleVi: 'Nhiệt huyết với công việc cao hơn hẳn trước đây.' },
      { word: '警戒', reading: 'けいかい', romaji: 'keikai', sinoVi: 'CẢNH GIỚI', meaningVi: 'Cảnh giác', exampleJp: '近年にもまして厳しい警戒が必要だ。', exampleVi: 'Cần cảnh giác cao độ hơn cả những năm gần đây.' },
      { word: '模範', reading: 'もはん', romaji: 'mohan', sinoVi: 'MÔ PHẠM', meaningVi: 'Tấm gương, hình mẫu', exampleJp: '多くの人の模範となるに足る行為。', exampleVi: 'Hành vi xứng đáng làm tấm gương cho mọi người.' },
      { word: '些細', reading: 'ささい', romaji: 'sasai', sinoVi: 'TA TẾ', meaningVi: 'Vụn vặt, nhỏ nhặt', exampleJp: '些細なことで悩むに足らない。', exampleVi: 'Chuyện vặt chẳng đáng bận tâm.' },
      { word: '同情', reading: 'どうじょう', romaji: 'doujou', sinoVi: 'ĐỒNG TÌNH', meaningVi: 'Đồng cảm', exampleJp: '同情に値する境遇だった。', exampleVi: 'Đó là hoàn cảnh đáng thương cảm.' },
      { word: '飛ぶ', reading: 'とぶ', romaji: 'tobu', sinoVi: 'PHI', meaningVi: 'Bay', exampleJp: '飛ぶがごとく走り去った。', exampleVi: 'Chạy vụt đi nhanh như bay.' },
      { word: '例年', reading: 'れいねん', romaji: 'reinen', sinoVi: 'LỆ NIÊN', meaningVi: 'Mọi năm, thường niên', exampleJp: '例年にもまして桜が早く咲いた。', exampleVi: 'Hoa anh đào nở sớm hơn cả mọi năm.' },
      { word: '価値観', reading: 'かちかん', romaji: 'kachikan', sinoVi: 'GIÁ TRỊ QUAN', meaningVi: 'Hệ giá trị', exampleJp: '議論するに値するテーマ。', exampleVi: 'Chủ đề đáng để thảo luận.' },
    ],
    grammar: [
      {
        pattern: '〜に値する（にあたいする）',
        meaningVi: 'Xứng đáng nhận được (khen ngợi, tôn kính, chú ý)',
        structure: 'N / Vる(こと) + に値する',
        explanation:
          'Bản chất: Đánh giá cao giá trị xứng đáng với danh từ trừu tượng đi trước (賞賛, 尊敬, 注目, 感謝, 同情).',
        examples: [
          { jp: '彼の勇敢な行動は、称賛に値する。', vi: 'Hành động dũng cảm của anh ấy xứng đáng được tán dương.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án chuẩn N1: この研究結果は世界の注目（　）。',
            options: ['に値する', 'にごとき', 'をよそに', 'にもまして'],
            correctAnswer: 'に値する',
            explanation: 'Xứng đáng thu hút sự chú ý của thế giới -> に値する.',
          },
        ],
      },
      {
        pattern: '〜に足る（にたる） / 〜に足りない',
        meaningVi: 'Đủ tư cách / Đáng để làm V | Không đáng kể gì (取るに足らない)',
        structure: 'Vる / N + に足る / に足りる',
        explanation:
          'Bản chất: Đủ độ tin cậy hoặc chất lượng để làm động từ phía trước (例: 信頼に足る = đáng tin; 取るに足らない = không đáng kể).',
        examples: [
          { jp: 'そんな噂は気にするに足りない。', vi: 'Tin đồn nhảm nhí đó chẳng đáng bận tâm.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành thành ngữ N1: それは取るに（　）小さな問題だ。',
            options: ['足らない', '値する', 'やまない', 'まじき'],
            correctAnswer: '足らない',
            explanation: '取るに足らない = nhỏ nhặt không đáng nhắc tới.',
          },
        ],
      },
      {
        pattern: '〜にもまして',
        meaningVi: 'Hơn cả N (vốn đã rất mạnh mẽ/cao rồi)',
        structure: 'N + にもまして',
        explanation:
          'Bản chất: So sánh với mốc vốn đã cao (như 以前, 例年, 誰) để nhấn mạnh hiện tại còn vượt trội hơn nữa.',
        examples: [
          { jp: '今年の冬は例年にもまして寒い。', vi: 'Mùa đông năm nay lạnh hơn cả mọi năm.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền mẫu so sánh vượt trội: 以前（　）、彼の日本語が流暢になった。',
            options: ['にもまして', 'に値して', 'にごとく', 'に足って'],
            correctAnswer: 'にもまして',
            explanation: 'Lưu loát hơn hẳn cả trước kia -> 以前にもまして.',
          },
        ],
      },
      {
        pattern: '〜ごとき / 〜ごとく / 〜ごとし',
        meaningVi: 'Như là / Cỡ như (cổ điển trang trọng hoặc hạ thấp/khiêm nhường)',
        structure: 'Nの / Vる + ごときN / ごとくV',
        explanation:
          'Bản chất: Phiên bản văn chương cổ của 〜のような・のように. Khi đi với ngôi thứ nhất (私ごとき) là khiêm nhường cực độ; đi với ngôi thứ hai/sự việc là coi thường.',
        examples: [
          { jp: '私ごときが意見を述べるのは恐れ多いことです。', vi: 'Kẻ hèn mọn như tôi mà nêu ý kiến thì thật thất lễ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn câu văn chương tương đương 夢のように: 夢の（　）短い時間だった。',
            options: ['ごとき', 'に足る', 'にもまして', 'ばかりに'],
            correctAnswer: 'ごとき',
            explanation: 'Nの + ごとき + N = giống như N.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N1,
    order: 76,
    slug: 'n1-bai-76-dac-thu-mien-cuong-n1',
    title: 'Bài 76 · Tư cách, Hoàn cảnh Đặc biệt & So sánh Miễn cưỡng (N1)',
    summary:
      'Làm chủ bộ ngữ pháp sắc thái tinh tế bậc N1: ～ともあろう, ～とあって, ～ばこそ và ～ならまだしも.',
    isPro: true,
    objectives: [
      'Diễn đạt sự ngạc nhiên trước lỗi sai ở bậc cao nhân bằng ～ともあろう',
      'Nắm chắc ～とあって (chỉ lý do đặc biệt tạo nên không khí khác thường) và ～ばこそ',
      'So sánh nhượng bộ "A thì còn tạm chấp nhận chứ B thì..." bằng ～ならまだしも',
    ],
    cultureTip:
      'Cấu trúc 「〜ばこそ」 là dạng rút gọn văn chương siêu đẹp của N3 「〜からこそ」 ("Chính vì... nên mới...").',
    dialogue: [
      {
        speaker: 'Khách',
        gender: 'female',
        segments: [
          { text: '有名な' },
          { text: '老舗', reading: 'しにせ' },
          { text: 'のセールとあって、朝から大勢の人が並んでいますね。' },
        ],
        romaji: 'Yuumei na shinise no seeru to atte, asa kara oozei no hito ga narande imasu ne.',
        meaningVi: 'Vì là đợt giảm giá của cửa hàng lâu đời nổi tiếng nên từ sáng đã rất đông người xếp hàng nhỉ.',
      },
    ],
    vocabulary: [
      { word: '老舗', reading: 'しにせ', romaji: 'shinise', sinoVi: 'LÃO PHỐ', meaningVi: 'Cửa hàng lâu đời uy tín', exampleJp: '京都の老舗とあって行列ができている。', exampleVi: 'Vì là tiệm lâu đời ở Kyoto nên xếp hàng dài.' },
      { word: '名門', reading: 'めいもん', romaji: 'meimon', sinoVi: 'DANH MÔN', meaningVi: 'Danh gia, danh tiếng', exampleJp: '名門大学ともあろうものが不祥事を起こした。', exampleVi: 'Mang danh trường đại học danh tiếng thế mà lại gây bê bối.' },
      { word: '不祥事', reading: 'ふしょうじ', romaji: 'fushouji', sinoVi: 'BẤT TƯỜNG SỰ', meaningVi: 'Bê bối, sự cố đáng tiếc', exampleJp: '企業の不祥事が大きく報じられた。', exampleVi: 'Vụ bê bối của doanh nghiệp bị đưa tin rầm rộ.' },
      { word: '愛情', reading: 'あいじょう', romaji: 'aijou', sinoVi: 'ÁI TÌNH', meaningVi: 'Tình yêu thương', exampleJp: '子どもの将来を思えばこそ厳しく叱るのだ。', exampleVi: 'Chính vì nghĩ cho tương lai con mới mắng nghiêm khắc.' },
      { word: '連休', reading: 'れんきゅう', romaji: 'renkyuu', sinoVi: 'LIÊN HƯU', meaningVi: 'Kỳ nghỉ lễ dài ngày', exampleJp: '大型連休とあって観光地はどこも満員だ。', exampleVi: 'Vì là kỳ nghỉ lễ dài nên điểm du lịch nào cũng kín chỗ.' },
      { word: '一流', reading: 'いちりゅう', romaji: 'ichiryuu', sinoVi: 'NHẤT LƯU', meaningVi: 'Hạng nhất, thượng hạng', exampleJp: '一流ホテルともあろうところがミスをした。', exampleVi: 'Mang tiếng khách sạn hàng đầu mà lại mắc lỗi.' },
      { word: '常識', reading: 'じょうしき', romaji: 'joushiki', sinoVi: 'THƯỜNG THỨC', meaningVi: 'Lẽ thường', exampleJp: '一度ならまだしも二度も同じミスをするとは。', exampleVi: 'Một lần thì còn bỏ qua chứ hai lần mắc lỗi y hệt thì thật bó tay.' },
      { word: '滅多に', reading: 'めったに', romaji: 'mettani', sinoVi: 'DIỆT ĐA', meaningVi: 'Hiếm khi', exampleJp: '滅多にない機会とあって申し込んだ。', exampleVi: 'Vì là cơ hội hiếm có nên tôi đã đăng ký.' },
      { word: '期待', reading: 'きたい', romaji: 'kitai', sinoVi: 'KỲ ĐÃI', meaningVi: 'Kỳ vọng', exampleJp: '期待が大きいからこそ、あるいは期待すればこそ落胆する。', exampleVi: 'Chính vì kỳ vọng lớn nên mới hụt hẫng.' },
      { word: '冗談', reading: 'じょうだん', romaji: 'joudan', sinoVi: 'NHŨNG ĐÀM', meaningVi: 'Lời nói đùa', exampleJp: '子どもならまだしも大人がそんなことを言うなんて。', exampleVi: 'Trẻ con thì còn châm chước chứ người lớn mà nói vậy được sao.' },
      { word: '本番', reading: 'ほんばん', romaji: 'honban', sinoVi: 'BẢN PHIÊN', meaningVi: 'Lúc thi thật / Diễn thật', exampleJp: '練習ならまだしも本番で間違えてしまった。', exampleVi: 'Lúc tập còn đỡ, đằng này thi thật lại sai.' },
      { word: '行列', reading: 'ぎょうれつ', romaji: 'gyouretsu', sinoVi: 'HÀNH LIỆT', meaningVi: 'Hàng người xếp hàng', exampleJp: '無料配布とあって長い行列ができた。', exampleVi: 'Vì phát miễn phí nên thành hàng dài.' },
      { word: '自覚', reading: 'じかく', romaji: 'jikaku', sinoVi: 'TỰ GIÁC', meaningVi: 'Ý thức tự giác', exampleJp: 'プロともあろう人が無責任だ。', exampleVi: 'Người tầm chuyên nghiệp mà lại vô trách nhiệm.' },
      { word: '厳格', reading: 'げんかく', romaji: 'genkaku', sinoVi: 'NGHIÊM CÁCH', meaningVi: 'Nghiêm khắc', exampleJp: '成功を願えばこそ厳格に指導する。', exampleVi: 'Chính vì mong thành công mới hướng dẫn nghiêm khắc.' },
      { word: '開催地', reading: 'かいさいち', romaji: 'kaisachi', sinoVi: 'KHAI TỔ CHỨC ĐỊA', meaningVi: 'Địa điểm tổ chức', exampleJp: '歴史ある開催地とあって話題を呼んだ。', exampleVi: 'Vì là địa điểm lịch sử nên thu hút sự chú ý.' },
    ],
    grammar: [
      {
        pattern: '〜ともあろう（人が / ものが）',
        meaningVi: 'Mang danh là bậc... thế mà lại (thất vọng/ngạc nhiên)',
        structure: 'N(vị thế cao) + ともあろう人・ものが',
        explanation:
          'Bản chất: Phê phán hoặc kinh ngạc khi một nhân vật uy tín, có địa vị cao lại làm chuyện ngớ ngẩn không xứng tầm.',
        examples: [
          { jp: '博士ともあろう人が、こんな初歩的な計算を間違えるとは信じられない。', vi: 'Tầm tiến sĩ thế mà lại tính nhầm phép tính sơ đẳng thế này thì khó tin thật.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền mẫu phù hợp: 会社の社長（　）方が、約束の時間を忘れるなんて。',
            options: ['ともあろう', 'とあって', 'ばこそ', 'ならまだしも'],
            correctAnswer: 'ともあろう',
            explanation: 'Phê phán nhẹ giám đốc mà quên hẹn -> ともあろう.',
          },
        ],
      },
      {
        pattern: '〜とあって',
        meaningVi: 'Vì dịp/lý do đặc biệt là N nên (cảnh tượng náo nhiệt/khác thường)',
        structure: 'N / Thể thông thường + とあって',
        explanation:
          'Bản chất: Lý do mang tính sự kiện hiếm có hoặc nổi bật khiến kết quả ở vế sau là đương nhiên (đông đúc, háo hức). Không dùng cho lý do thông thường hay cảm xúc cá nhân.',
        examples: [
          { jp: '人気アイドルのコンサートとあって、会場周辺は人であふれていた。', vi: 'Vì là đêm nhạc của thần tượng nổi tiếng nên quanh sân vận động đông nghẹt người.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Tin tức sự kiện: 有名画家の初個展（　）、全国からファンが集まった。',
            options: ['とあって', 'ともあろう', 'ならまだしも', 'にしては'],
            correctAnswer: 'とあって',
            explanation: 'Sự kiện đặc biệt thu hút đông đảo khách -> とあって.',
          },
        ],
      },
      {
        pattern: '〜ばこそ',
        meaningVi: 'Chính vì V/tình yêu/lý do đó nên mới...',
        structure: 'Vば / Aければ / Naであれば / Nであれば + こそ',
        explanation:
          'Bản chất: Dạng trang trọng, đậm chất văn viết của からこそ — nhấn mạnh động cơ duy nhất sâu sắc.',
        examples: [
          { jp: 'あなたを信頼すればこそ、この仕事を任せたのです。', vi: 'Chính vì tin tưởng bạn nên tôi mới giao công việc này.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền cấu trúc văn viết: 君の未来を案じ（　）、厳しい忠告をするのだ。',
            options: ['ればこそ', 'とあって', 'ともあろう', 'ならまだしも'],
            correctAnswer: 'ればこそ',
            explanation: '案じる (chia điều kiện ば: 案じれば) + こそ ("chính vì lo lắng cho tương lai bạn nên mới...").',
          },
        ],
      },
      {
        pattern: '〜ならまだしも',
        meaningVi: 'Nếu là X thì còn tạm chấp nhận được, đằng này Y thì quá đáng lắm rồi',
        structure: 'N / Thể thông thường + ならまだしも',
        explanation:
          'Bản chất: Đưa ra tiêu chuẩn thứ nhất có thể châm chước, để làm nổi bật trường hợp thứ hai thực sự không chấp nhận nổi.',
        examples: [
          { jp: '5分の遅刻ならまだしも、連絡なしで1時間も遅れるとは呆れた。', vi: 'Trễ 5 phút thì còn châm chước chứ trễ cả tiếng không báo trước thì bó tay thật.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu phê bình: 初心者（　）、3年もやっていてこのミスはおかしい。',
            options: ['ならまだしも', 'とあって', 'ともあろう', 'ばかりに'],
            correctAnswer: 'ならまだしも',
            explanation: 'Người mới thì còn tạm thông cảm chứ làm 3 năm rồi -> ならまだしも.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N1,
    order: 77,
    slug: 'n1-bai-77-cuc-diem-hoc-thuat-n1',
    title: 'Bài 77 · Cực điểm & Phủ trùm Trạng thái N1',
    summary:
      'Làm chủ 4 cấu trúc biểu cảm cực độ và toàn phần của N1: ～極まりない, ～極み, ～ずくめ và ～きらいがある.',
    isPro: true,
    objectives: [
      'Diễn tả mức độ tột cùng của cảm xúc/tính chất bằng ～極まりない và ～の極み',
      'Dùng ～ずくめ mô tả trạng thái "toàn bộ từ đầu đến chân chỉ toàn N"',
      'Nhận diện cách phê bình tế nhị nhưng sắc bén trong báo chí N1 bằng ～きらいがある',
    ],
    cultureTip:
      'Người Nhật ưa lối phê bình uyển chuyển: thay vì nói thẳng ai đó "lười" hay "nóng vội", văn viết N1 dùng 「〜きらいがある」 ("Có phần hơi nghiêng về xu hướng...").',
    dialogue: [
      {
        speaker: 'Khách mời',
        gender: 'male',
        segments: [
          { text: 'このような立派な賞をいただき、' },
          { text: '光栄', reading: 'こうえい' },
          { text: 'の' },
          { text: '極', reading: 'きわ' },
          { text: 'みです。' },
        ],
        romaji: 'Kono you na rippa na shou o itadaki, kouei no kiwami desu.',
        meaningVi: 'Được trao tặng giải thưởng cao quý thế này, tôi lấy làm vinh hạnh tột bậc.',
      },
    ],
    vocabulary: [
      { word: '光栄', reading: 'こうえい', romaji: 'kouei', sinoVi: 'QUANG VINH', meaningVi: 'Vinh dự, vinh hạnh', exampleJp: 'ご招待いただき光栄の極みです。', exampleVi: 'Được mời tham dự thật là vinh hạnh tột bậc.' },
      { word: '失礼', reading: 'しつれい', romaji: 'shitsurei', sinoVi: 'THẤT LỄ', meaningVi: 'Vô lễ, bất lịch sự', exampleJp: '挨拶もしないとは失礼極まりない。', exampleVi: 'Không thèm chào hỏi thật là vô lễ hết sức.' },
      { word: '危険', reading: 'きけん', romaji: 'kiken', sinoVi: 'NGUY HIỂM', meaningVi: 'Nguy hiểm', exampleJp: '無灯火運転は危険極まりない行為だ。', exampleVi: 'Lái xe không đèn là hành vi nguy hiểm tột độ.' },
      { word: '贅沢', reading: 'ぜいたく', romaji: 'zeitaku', sinoVi: 'XA XỈ', meaningVi: 'Xa xỉ, sang trọng', exampleJp: '高級ホテルで贅沢ずくめの旅をした。', exampleVi: 'Có chuyến du lịch xa hoa ngập tràn ở khách sạn hạng sang.' },
      { word: '黒', reading: 'くろ', romaji: 'kuro', sinoVi: 'HẮC', meaningVi: 'Màu đen', exampleJp: '全身黒ずくめの服を着た男性。', exampleVi: 'Người đàn ông mặc đồ đen từ đầu đến chân.' },
      { word: '悲観的', reading: 'ひかんてき', romaji: 'hikanteki', sinoVi: 'BI QUAN ĐÍCH', meaningVi: 'Bi quan', exampleJp: '彼は物事を悲観的に考えるきらいがある。', exampleVi: 'Cậu ấy có khuynh hướng hay suy nghĩ bi quan.' },
      { word: '独断', reading: 'どくだん', romaji: 'dokudan', sinoVi: 'ĐỘC ĐOÁN', meaningVi: 'Độc đoán, tự quyết một mình', exampleJp: '最近の上層部は独断で決めるきらいがある。', exampleVi: 'Ban lãnh đạo gần đây có phần hơi độc đoán.' },
      { word: '感謝', reading: 'かんしゃ', romaji: 'kansha', sinoVi: 'CẢM TẠ', meaningVi: 'Cảm tạ', exampleJp: '皆様のご支援に感謝の極みでございます。', exampleVi: 'Vô cùng cảm kích trước sự hỗ trợ của quý vị.' },
      { word: '不愉快', reading: 'ふゆかい', romaji: 'fuyukai', sinoVi: 'BẤT DU KHOÁI', meaningVi: 'Khó chịu, bực mình', exampleJp: '根拠のない批判は不愉快極まりない。', exampleVi: 'Chỉ trích vô căn cứ thật khó chịu hết mức.' },
      { word: '幸運', reading: 'こううん', romaji: 'kouun', sinoVi: 'HẠNH VẬN', meaningVi: 'May mắn', exampleJp: '今年は良いことずくめの一年だった。', exampleVi: 'Năm nay là một năm toàn điều tốt đẹp.' },
      { word: '感激', reading: 'かんげき', romaji: 'kangeki', sinoVi: 'CẢM KÍCH', meaningVi: 'Cảm kích sâu sắc', exampleJp: '感動の極みに涙が止まらなかった。', exampleVi: 'Xúc động đến tột độ không cầm nổi nước mắt.' },
      { word: '浅はか', reading: 'あさはか', romaji: 'asahaka', sinoVi: 'THIỂN', meaningVi: 'Nông cạn, hời hợt', exampleJp: '浅はか極まりない考えだ。', exampleVi: 'Suy nghĩ nông cạn hết sức.' },
      { word: '依存', reading: 'いぞん', romaji: 'izon', sinoVi: 'Y TỒN', meaningVi: 'Phụ thuộc, ỷ lại', exampleJp: '現代人はスマホに依存しすぎるきらいがある。', exampleVi: 'Người hiện đại có xu hướng hơi phụ thuộc quá mức vào điện thoại.' },
      { word: '親切', reading: 'しんせつ', romaji: 'shinsetsu', sinoVi: 'THÂN THIẾT', meaningVi: 'Tử tế, ân cần', exampleJp: '親切の極みともいえる対応だった。', exampleVi: 'Cách ứng xử có thể nói là ân cần tột bậc.' },
      { word: '結構', reading: 'けっこう', romaji: 'kekkou', sinoVi: 'KẾT CẤU', meaningVi: 'Đẹp đẽ, tuyệt vời', exampleJp: 'お祝いに結構ずくめの品をもらった。', exampleVi: 'Nhận toàn quà tặng sang trọng nhân dịp chúc mừng.' },
    ],
    grammar: [
      {
        pattern: '〜極まりない（きわまりない） / 〜極まる',
        meaningVi: 'Vô cùng / Tột độ / Hết sức (tính từ Na)',
        structure: 'Na(bỏ な) + 極まりない / 極まる',
        explanation:
          'Bản chất: Biểu đạt mức độ cao nhất không thể hơn được nữa, hay gặp nhất với đánh giá phê phán mạnh mẽ (失礼極まりない, 危険極まりない, 遺憾極まりない).',
        examples: [
          { jp: '責任を他人に押し付けるとは、身勝手極まりない。', vi: 'Đổ trách nhiệm cho người khác thật ích kỷ hết mức.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án chuẩn N1: 電車の中で大声で騒ぐのは、迷惑（　）。',
            options: ['極まりない', 'ずくめだ', 'きらいがある', 'の至りだ'],
            correctAnswer: '極まりない',
            explanation: 'Làm phiền tột độ -> 迷惑 (tính từ Na) + 極まりない.',
          },
        ],
      },
      {
        pattern: '〜の極み（のきわみ） / 〜の至り（のいたり）',
        meaningVi: 'Tột bậc / Cực điểm của cảm xúc (vinh dự, cảm kích, xấu hổ)',
        structure: 'N(cảm xúc) + の極み / の至り',
        explanation:
          'Bản chất: Danh từ trừu tượng đi sau の cực kỳ trang trọng trong lễ nghi: 痛恨の極み (đau xót tột cùng), 光栄の至り (vinh hạnh tột bậc).',
        examples: [
          { jp: '若い頃の無知の至りで、恥ずかしい限りだ。', vi: 'Thật vô cùng xấu hổ vì sự thiếu hiểu biết thuở trẻ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Lễ trao giải: この度の大賞受賞は、まさに喜び（　）です。',
            options: ['の極み', 'きらい', 'ずくめ', 'ようがない'],
            correctAnswer: 'の極み',
            explanation: 'Niềm vui tột bậc -> 喜びの極み.',
          },
        ],
      },
      {
        pattern: '〜ずくめ',
        meaningVi: 'Toàn là / Ngập tràn toàn bộ là N (không lẫn thứ khác)',
        structure: 'N + ずくめ',
        explanation:
          'Bản chất: Mô tả toàn bộ trang phục, sự kiện hay khoảng thời gian hoàn toàn đồng nhất một thứ (黒ずくめ toàn đồ đen; 良いことずくめ toàn điều tốt).',
        examples: [
          { jp: '今週は仕事も恋も良いことずくめだ。', vi: 'Tuần này từ công việc đến tình cảm đều toàn tin vui.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu mô tả trang phục: 彼女は全身白（　）のファッションで現れた。',
            options: ['ずくめ', '極み', 'だらけ', 'きらい'],
            correctAnswer: 'ずくめ',
            explanation: 'Toàn bộ đồng bộ trang phục màu trắng dùng ずくめ (だらけ thiên về thứ bẩn/lỗi).',
          },
        ],
      },
      {
        pattern: '〜きらいがある',
        meaningVi: 'Có phần hơi có khuynh hướng tiêu cực là V',
        structure: 'Vる / Nの + きらいがある',
        explanation:
          'Bản chất: Nhận xét khách quan nhẹ nhàng về một thói quen hoặc nhược điểm hay nghiêng về hướng xấu (phù hợp đánh giá cá nhân, tổ chức, xu hướng xã hội).',
        examples: [
          { jp: '彼は細かいことを気にしすぎるきらいがある。', vi: 'Cậu ấy có phần hơi để tâm quá mức vào tiểu tiết.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền mẫu nhận xét N1: 日本のメディアは一時的な流行に飛びつく（　）。',
            options: ['きらいがある', 'ずくめだ', 'の極みだ', '極まりない'],
            correctAnswer: 'きらいがある',
            explanation: 'Truyền thông có xu hướng hay chạy theo mốt nhất thời -> きらいがある.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N1,
    order: 78,
    slug: 'n1-bai-78-cam-xuc-va-he-qua-n1',
    title: 'Bài 78 · Cảm xúc Dâng tràn & Hệ quả Tất yếu (N1)',
    summary:
      'Làm chủ cấu trúc cảm thán văn học và lập luận tinh tế: ～といったらない, ～にたえない, ～てしかるべきだ và ～べくもない.',
    isPro: true,
    objectives: [
      'Diễn đạt cảm xúc đến cực độ không lời tả xiết với ～といったらない và ～にたえない',
      'Khẳng định điều hiển nhiên đáng làm bằng ～てしかるべきだ',
      'Hiểu sắc thái bất khả thi văn chương của ～べくもない',
    ],
    cultureTip:
      'Khi viết bài xã luận Nhật Bản, câu 「政府は適切な説明責任を果たしてしかるべきだ」 thể hiện quan điểm kiên quyết nhưng văn minh và học thuật.',
    dialogue: [
      {
        speaker: 'Phóng viên',
        gender: 'female',
        segments: [
          { text: '度重なる遅延に対し、乗客の不満は' },
          { text: '想像', reading: 'そうぞう' },
          { text: 'するに' },
          { text: '難', reading: 'かた' },
          { text: 'くありません。関係者は謝罪してしかるべきです。' },
        ],
        romaji: 'Dokasanaru chien ni taishi, joukyaku no fuman wa souzou suru ni kataku arimasen. Kankeisha wa shazai shite shikarubeki desu.',
        meaningVi: 'Trước tình trạng chậm chuyến liên tiếp, sự bất mãn của hành khách không khó để hình dung. Bên liên quan đáng phải xin lỗi.',
      },
    ],
    vocabulary: [
      { word: '退屈', reading: 'たいくつ', romaji: 'taikutsu', sinoVi: 'THOÁI KHUẤT', meaningVi: 'Buồn chán', exampleJp: '待ち時間の退屈さといったらなかった。', exampleVi: 'Cảm giác chán ngán lúc chờ đợi thật không tả xiết.' },
      { word: '遺憾', reading: 'いかん', romaji: 'ikan', sinoVi: 'DI HÁM', meaningVi: 'Đáng tiếc sâu sắc', exampleJp: 'この結果は遺憾に堪えない。', exampleVi: 'Kết quả này thật đáng tiếc khôn nguôi.' },
      { word: '謝罪', reading: 'しゃざい', romaji: 'shazai', sinoVi: 'TẠ TỘI', meaningVi: 'Xin lỗi trang trọng', exampleJp: 'ミスをした側が謝罪してしかるべきだ。', exampleVi: 'Phía gây lỗi đáng lẽ phải xin lỗi.' },
      { word: '望む', reading: 'のぞむ', romaji: 'nozomu', sinoVi: 'VỌNG', meaningVi: 'Kỳ vọng, mong cầu', exampleJp: 'これ以上の発展は望むべくもない。', exampleVi: 'Không thể mong cầu phát triển hơn thế được nữa.' },
      { word: '処罰', reading: 'しょばつ', romaji: 'shobatsu', sinoVi: 'XỬ PHẠT', meaningVi: 'Xử phạt', exampleJp: 'ルール違反者は厳しく処罰されてしかるべきだ。', exampleVi: 'Người vi phạm quy tắc đáng bị xử phạt nghiêm.' },
      { word: '感謝', reading: 'かんしゃ', romaji: 'kansha', sinoVi: 'CẢM TẠ', meaningVi: 'Tri ân', exampleJp: '感謝に堪えないお言葉をいただいた。', exampleVi: 'Nhận được những lời nói khiến tôi cảm kích khôn xiết.' },
      { word: '美しさ', reading: 'うつくしさ', romaji: 'utsukushisa', sinoVi: 'MỸ', meaningVi: 'Vẻ đẹp', exampleJp: '山頂からの美しさといったらなかった。', exampleVi: 'Vẻ đẹp nhìn từ đỉnh núi thật không lời nào tả nổi.' },
      { word: '比較', reading: 'ひかく', romaji: 'hikaku', sinoVi: 'TỶ GIÁC', meaningVi: 'So sánh', exampleJp: '両者の技術力は比ぶべくもない。', exampleVi: 'Năng lực kỹ thuật đôi bên không thể so sánh cùng bậc được.' },
      { word: '聞く', reading: 'きく', romaji: 'kiku', sinoVi: 'VĂN', meaningVi: 'Nghe thấy', exampleJp: '見るに堪えない惨状だった。', exampleVi: 'Đó là thảm cảnh không nỡ nhìn nổi.' },
      { word: '評価', reading: 'ひょうか', romaji: 'hyouka', sinoVi: 'BÌNH GIÁ', meaningVi: 'Đánh giá', exampleJp: '彼の貢献はもっと高く評価されてしかるべきだ。', exampleVi: 'Đóng góp của anh ấy xứng đáng được đánh giá cao hơn nữa.' },
      { word: '滑稽', reading: 'こっけい', romaji: 'kokkei', sinoVi: 'HOẠT KÊ', meaningVi: 'Khôi hài, lố bịch', exampleJp: 'その姿の滑稽さといったらない。', exampleVi: 'Dáng vẻ đó buồn cười không chịu nổi.' },
      { word: '想像', reading: 'そうぞう', romaji: 'souzou', sinoVi: 'TƯỞNG TƯỢNG', meaningVi: 'Tưởng tượng', exampleJp: '苦労は想像に難くない。', exampleVi: 'Sự vất vả chẳng khó để hình dung.' },
      { word: '納得', reading: 'なっとく', romaji: 'nattoku', sinoVi: 'NẠP ĐẮC', meaningVi: 'Đồng thuận', exampleJp: '事前に十分な説明があってしかるべきだ。', exampleVi: 'Đáng lý phải có giải thích đầy đủ từ trước.' },
      { word: '知れる', reading: 'しれる', romaji: 'shireru', sinoVi: 'TRI', meaningVi: 'Được biết tới', exampleJp: '真実は神のみぞ知る、人間に知るべくもない。', exampleVi: 'Sự thật con người chẳng thể nào biết được.' },
      { word: '感動的', reading: 'かんどうてき', romaji: 'kandouteki', sinoVi: 'CẢM ĐỘNG ĐÍCH', meaningVi: 'Đầy xúc động', exampleJp: '再会の喜びといったらなかった。', exampleVi: 'Niềm vui ngày hội ngộ thật khó tả thành lời.' },
    ],
    grammar: [
      {
        pattern: '〜といったらない / 〜といったらありはしない',
        meaningVi: 'Không có gì tả nổi độ... (cảm thán cực độ)',
        structure: 'N / Aい / Aさ / Na + といったらない',
        explanation:
          'Bản chất: Phóng đại cảm xúc vui, buồn, chán, đẹp, ngán ngẩm lên tới cực hạn không từ nào diễn đạt hết.',
        examples: [
          { jp: '試験に合格したときの嬉しさといったらなかった。', vi: 'Niềm vui lúc nhận tin đỗ kỳ thi thật không lời nào tả xiết.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền mẫu cảm thán N1: 真夏の満員電車の暑さ（　）。',
            options: ['といったらない', 'に堪えない', 'てしかるべきだ', 'べくもない'],
            correctAnswer: 'といったらない',
            explanation: 'Nóng ngột ngạt không gì tả nổi -> 暑さといったらない.',
          },
        ],
      },
      {
        pattern: '〜に堪えない（にたえない）',
        meaningVi: '(1) Cảm xúc sâu sắc khôn nguôi / (2) Quá tệ không chịu nổi để nhìn/nghe',
        structure: 'N(cảm xúc) / Vる(見る・聞く) + に堪えない',
        explanation:
          'Bản chất: Hai mặt rõ rệt tùy danh/động từ: với 感謝/遺憾 là "vô cùng"; với 見る/聞く/読む là "tệ đến nỗi không nỡ xem/nghe".',
        examples: [
          { jp: '被害者の証言は聞くに堪えないものだった。', vi: 'Lời khai của nạn nhân thật đau lòng không nỡ nghe nổi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: 大切な資料を紛失したとは、実に遺憾（　）。',
            options: ['に堪えない', 'といったらない', 'べくもない', 'てしかるべきだ'],
            correctAnswer: 'に堪えない',
            explanation: 'Thật đáng tiếc sâu sắc -> 遺憾に堪えない.',
          },
        ],
      },
      {
        pattern: '〜てしかるべきだ',
        meaningVi: 'Đương nhiên nên / Đáng phải làm V như lẽ công bằng',
        structure: 'Vて + しかるべきだ',
        explanation:
          'Bản chất: Cao cấp và học thuật hơn べきだ, dùng khi yêu cầu quyền lợi chính đáng, trách nhiệm hoặc đánh giá công minh.',
        examples: [
          { jp: '長時間働いたのだから、正当な報酬が支払われてしかるべきだ。', vi: 'Vì đã làm việc nhiều giờ nên xứng đáng được trả thù lao công bằng.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án chuẩn N1: 責任者は公の場で説明（　）。',
            options: ['してしかるべきだ', 'しべくもない', 'するなりだ', 'したといったらない'],
            correctAnswer: 'してしかるべきだ',
            explanation: 'Người chịu trách nhiệm đương nhiên phải giải thích công khai -> してしかるべきだ.',
          },
        ],
      },
      {
        pattern: '〜べくもない',
        meaningVi: 'Không thể nào / Không có hy vọng làm được V (văn viết)',
        structure: 'Vる + べくもない | する -> すべくもない / するべくもない',
        explanation:
          'Bản chất: Phủ định hoàn toàn khả năng thành hiện thực trong văn chương và luận thuyết (ví dụ: 知るべくもない "không thể nào biết nổi").',
        examples: [
          { jp: '初心者がプロに勝てるべくもない。', vi: 'Người mới tập thì không đời nào thắng nổi tuyển thủ chuyên nghiệp.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền mẫu bất khả thi văn viết: 100年後の世界など、今の私たちには想像（　）。',
            options: ['すべくもない', 'してしかるべきだ', 'に堪えない', 'といったらない'],
            correctAnswer: 'すべくもない',
            explanation: 'Không thể nào tưởng tượng nổi -> 想像すべくもない.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N1,
    order: 79,
    slug: 'n1-bai-79-nghi-luan-bao-chi-n1',
    title: 'Bài 79 · Cấu trúc Nghị luận & Báo cáo N1',
    summary:
      'Làm chủ các cụm từ khóa lập luận N1 trong báo cáo chính sách và đọc hiểu dài: ～に即して, ～にかこつけて, ～をよそに và ～をものともせずに.',
    isPro: true,
    objectives: [
      'Dùng ～に即して ("dựa sát trên thực tế/quy định") trong văn bản chuyên môn',
      'Phân biệt ～にかこつけて ("lấy cớ là X để thực hiện mục đích riêng Y") và ～をよそに ("phớt lờ bất chấp mọi lo lắng xung quanh")',
      'Nắm 15 từ vựng chính trị, xã hội và quản trị chiến lược N1',
    ],
    cultureTip:
      'Chú ý mẫu 「〜をよそに」 rất hay được báo chí Nhật sử dụng để tạo tương phản sắc bén: ví dụ dân chúng lo lắng vật giá leo thang trong khi chính sách vẫn bất động.',
    dialogue: [
      {
        speaker: 'Biên tập viên',
        gender: 'female',
        segments: [
          { text: '現場の' },
          { text: '実情', reading: 'じつじょう' },
          { text: 'に即して、' },
          { text: 'マニュアル', reading: 'まにゅある' },
          { text: 'を改定しましょう。' },
        ],
        romaji: 'Genba no jitsujou ni sokushite, manyuaru o kaitei shimashou.',
        meaningVi: 'Hãy chỉnh sửa sổ tay hướng dẫn bám sát theo đúng thực trạng hiện trường.',
      },
    ],
    vocabulary: [
      { word: '実情', reading: 'じつじょう', romaji: 'jitsujou', sinoVi: 'THỰC TÌNH', meaningVi: 'Tình hình thực tế', exampleJp: '実情に即した対応が求められる。', exampleVi: 'Đòi hỏi cách xử lý bám sát thực tế.' },
      { word: '改定', reading: 'かいてい', romaji: 'kaitei', sinoVi: 'CẢI ĐỊNH', meaningVi: 'Sửa đổi, hiệu chỉnh', exampleJp: '法令に即して規則を改定する。', exampleVi: 'Hiệu chỉnh quy tắc bám sát theo pháp lệnh.' },
      { word: '視察', reading: 'しさつ', romaji: 'shisatsu', sinoVi: 'THỊ SÁT', meaningVi: 'Thị sát, khảo sát', exampleJp: '出張にかこつけて観光を楽しんだ。', exampleVi: 'Lấy cớ đi công tác để tranh thủ du lịch.' },
      { word: '懸念', reading: 'けねん', romaji: 'kenen', sinoVi: 'HUYỀN NIỆM', meaningVi: 'Mối quan ngại, lo lắng', exampleJp: '周囲の懸念をよそに計画を進めた。', exampleVi: 'Phớt lờ nỗi lo của mọi người xung quanh để xúc tiến kế hoạch.' },
      { word: '逆境', reading: 'ぎゃっきょう', romaji: 'gyakkyou', sinoVi: 'NGHỊCH CẢNH', meaningVi: 'Nghịch cảnh', exampleJp: '逆境をものともせず挑戦し続けた。', exampleVi: 'Bất chấp nghịch cảnh vẫn tiếp tục thử thách.' },
      { word: '病魔', reading: 'びょうま', romaji: 'byouma', sinoVi: 'BỆNH MA', meaningVi: 'Bệnh tật hiểm nghèo', exampleJp: '病魔をものともせずに復帰を果たした。', exampleVi: 'Vượt qua bệnh tật để tái xuất.' },
      { word: '見舞い', reading: 'みまい', romaji: 'mimai', sinoVi: 'KIẾN VŨ', meaningVi: 'Thăm hỏi người ốm', exampleJp: 'お見舞いにかこつけて様子を探りに来た。', exampleVi: 'Lấy cớ thăm bệnh để dò la tình hình.' },
      { word: '忠告', reading: 'ちゅうこく', romaji: 'chuukoku', sinoVi: 'TRUNG CÁO', meaningVi: 'Lời khuyên chân thành', exampleJp: '医師の忠告をよそにタバコを吸い続ける。', exampleVi: 'Phớt lờ lời khuyên của bác sĩ mà vẫn hút thuốc.' },
      { word: '事実', reading: 'じじつ', romaji: 'jijitsu', sinoVi: 'SỰ THỰC', meaningVi: 'Sự thật', exampleJp: '事実に即して冷静に分析する。', exampleVi: 'Phân tích điềm tĩnh dựa trên đúng sự thật.' },
      { word: '悪天候', reading: 'あくてんこう', romaji: 'akutenkou', sinoVi: 'ÁC THIÊN HẬU', meaningVi: 'Thời tiết xấu', exampleJp: '悪天候をものともせず山頂を目指した。', exampleVi: 'Bất chấp thời tiết xấu vẫn hướng lên đỉnh núi.' },
      { word: '批判', reading: 'ひはん', romaji: 'hihan', sinoVi: 'PHÊ PHÁN', meaningVi: 'Chỉ trích', exampleJp: '世間の批判をよそに独断で決定した。', exampleVi: 'Bỏ ngoài tai chỉ trích của dư luận để tự quyết.' },
      { word: '法律', reading: 'ほうりつ', romaji: 'houritsu', sinoVi: 'PHÁP LUẬT', meaningVi: 'Pháp luật', exampleJp: '憲法の理念に即した解釈を行う。', exampleVi: 'Giải thích bám sát tư tưởng hiến pháp.' },
      { word: '体調不良', reading: 'たいちょうふりょう', romaji: 'taichou furyou', sinoVi: 'THỂ ĐIỀU BẤT LƯƠNG', meaningVi: 'Sức khỏe không tốt', exampleJp: '体調不良にかこつけて会議を休んだ。', exampleVi: 'Viện cớ không khỏe để nghỉ họp.' },
      { word: '世論', reading: 'よろん', romaji: 'yoron', sinoVi: 'THẾ LUẬN', meaningVi: 'Dư luận', exampleJp: '世論の反対をよそに法案が通過した。', exampleVi: 'Phớt lờ phản đối của dư luận, dự luật vẫn thông qua.' },
      { word: '伝統的', reading: 'でんとうてき', romaji: 'dentouteki', sinoVi: 'TRUYỀN THỐNG ĐÍCH', meaningVi: 'Mang tính truyền thống', exampleJp: '時代の変化に即して伝統も見直す。', exampleVi: 'Rà soát truyền thống bám sát theo biến đổi thời đại.' },
    ],
    grammar: [
      {
        pattern: '〜に即して（にそくして）',
        meaningVi: 'Bám sát theo đúng (sự thật, luật, hoàn cảnh thực tế)',
        structure: 'N + に即して / に即したN',
        explanation:
          'Bản chất: Không rời xa nguyên lý hoặc thực trạng gốc — làm đúng theo từng chi tiết thực tế thay vì lý thuyết suông.',
        examples: [
          { jp: '時代のニーズに即したカリキュラムを作る。', vi: 'Xây dựng giáo trình bám sát nhu cầu của thời đại.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án chuẩn N1: 法の精神（　）公正な判断を下す。',
            options: ['に即して', 'にかこつけて', 'をよそに', 'ともあろう'],
            correctAnswer: 'に即して',
            explanation: 'Phán xét công bằng bám sát tinh thần pháp luật -> に即して.',
          },
        ],
      },
      {
        pattern: '〜にかこつけて',
        meaningVi: 'Lấy cớ / Viện cớ là N để làm chuyện riêng tư khác',
        structure: 'N + にかこつけて',
        explanation:
          'Bản chất: Mang sắc thái mưu mẹo nhẹ hoặc phê phán — mượn danh nghĩa hợp lý bên ngoài để phục vụ ý đồ riêng.',
        examples: [
          { jp: '病気見舞いにかこつけて、好きな人の家を訪ねた。', vi: 'Viện cớ sang thăm người ốm để qua nhà người mình thích.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền mẫu phù hợp: 勉強会（　）、実はみんなでおしゃべりしただけだ。',
            options: ['にかこつけて', 'に即して', 'をものともせず', 'をよそに'],
            correctAnswer: 'にかこつけて',
            explanation: 'Viện cớ nhóm học tập thực chất là tụ tập nói chuyện -> にかこつけて.',
          },
        ],
      },
      {
        pattern: '〜をよそに',
        meaningVi: 'Bỏ ngoài tai / Phớt lờ (nỗi lo, dư luận, lời khuyên xung quanh)',
        structure: 'N + をよそに',
        explanation:
          'Bản chất: Chủ ngữ hành động vô tư hoặc cố chấp, hoàn toàn phớt lờ phản ứng/cảm xúc của môi trường xung quanh.',
        examples: [
          { jp: '親の心配をよそに、息子は夜遅くまで遊んでいる。', vi: 'Phớt lờ nỗi lo của bố mẹ, cậu con trai vẫn đi chơi tới khuya.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: 住民たちの抗議（　）、建設工事は強行された。',
            options: ['をよそに', 'に即して', 'にかこつけて', 'ともなると'],
            correctAnswer: 'をよそに',
            explanation: 'Phớt lờ phản đối của cư dân -> をよそに.',
          },
        ],
      },
      {
        pattern: '〜をものともせずに',
        meaningVi: 'Bất chấp không hề nao núng trước (khó khăn lớn, nghịch cảnh)',
        structure: 'N + をものともせずに / をものともせず',
        explanation:
          'Bản chất: Tôn vinh bản lĩnh kiên cường coi thường gian khổ, bệnh tật hay thời tiết khắc nghiệt.',
        examples: [
          { jp: '厳しい寒さをものともせず、選手たちは練習に励んだ。', vi: 'Bất chấp giá rét khắc nghiệt, các vận động viên vẫn hăng say luyện tập.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền cấu trúc khen ngợi bản lĩnh: 大怪我（　）、見事に金メダルを取った。',
            options: ['をものともせずに', 'をよそに', 'にかこつけて', 'にほかならず'],
            correctAnswer: 'をものともせずに',
            explanation: 'Vượt qua chấn thương nặng không hề chùn bước -> をものともせずに.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N1,
    order: 80,
    slug: 'n1-bai-80-tong-hop-van-viet-hoc-thuat-n1',
    title: 'Bài 80 · Tổng hợp N1 — Văn phong Học thuật & Kinh tế',
    summary:
      'Chốt hạ lộ trình N1 với 4 cấu trúc văn ngôn cổ điển còn sống trong văn bản pháp lý – kinh tế: ～んがため（に）, ～べく, ～まじき và ～たりとも.',
    isPro: true,
    objectives: [
      'Sử dụng cặp mục đích cổ điển ～んがために và ～べく ("cốt để / nhằm mục tiêu...")',
      'Khẳng định điều tuyệt đối cấm kỵ về đạo đức nghề nghiệp bằng ～まじき',
      'Nhấn mạnh không ngoại lệ dù chỉ đơn vị nhỏ nhất với ～たりとも',
    ],
    cultureTip:
      'Nếu bạn đọc báo tài chính Nikkei hay thi JLPT N1 thật, cụm 「一秒たりとも無駄にできない」 ("Dù chỉ 1 giây cũng không thể lãng phí") hay 「あるまじき行為」 ("Hành vi không thể chấp nhận") sẽ lập tức giúp bạn ghi điểm tối đa!',
    dialogue: [
      {
        speaker: 'Thẩm phán',
        gender: 'male',
        segments: [
          { text: '人の命を預かる者として、決して' },
          { text: '許', reading: 'ゆる' },
          { text: 'すまじき行為である。一分たりとも' },
          { text: '油断', reading: 'ゆだん' },
          { text: 'は許されない。' },
        ],
        romaji: 'Hito no inochi o azukaru mono to shite, kesshite yurusu majiki koui de aru. Ippun tari to mo yudan wa yurusarenai.',
        meaningVi: 'Là người nắm giữ sinh mạng con người, đây là hành vi tuyệt đối không thể dung thứ. Dù chỉ một phút cũng không được phép lơ là.',
      },
    ],
    vocabulary: [
      { word: '利益', reading: 'りえき', romaji: 'rieki', sinoVi: 'LỢI ÍCH', meaningVi: 'Lợi nhuận, lợi ích', exampleJp: '目先の利益を得んがために不正を行った。', exampleVi: 'Chỉ cốt để thu lợi trước mắt mà làm chuyện bất chính.' },
      { word: '改革', reading: 'かいかく', romaji: 'kaikaku', sinoVi: 'CẢI CÁCH', meaningVi: 'Cải cách', exampleJp: '現状を打破すべく改革に乗り出した。', exampleVi: 'Bắt tay cải cách nhằm phá vỡ hiện trạng.' },
      { word: '道徳', reading: 'どうとく', romaji: 'doutoku', sinoVi: 'ĐẠO ĐỨC', meaningVi: 'Đạo đức', exampleJp: '教育者としてあるまじき言動だ。', exampleVi: 'Là hành ngôn tuyệt đối không nên có ở người làm giáo dục.' },
      { word: '一刻', reading: 'いっこく', romaji: 'ikkoku', sinoVi: 'NHẤT KHẮC', meaningVi: 'Một khoảnh khắc, từng giây', exampleJp: '一刻たりとも猶予は許されない。', exampleVi: 'Dù chỉ một khắc cũng không được phép chần chừ.' },
      { word: '打破', reading: 'だは', romaji: 'daha', sinoVi: 'ĐẢ PHÁ', meaningVi: 'Phá vỡ thế bế tắc', exampleJp: '停滞を打破すべく新案を出す。', exampleVi: 'Đưa phương án mới để phá vỡ sự trì trệ.' },
      { word: '使命', reading: 'しめい', romaji: 'shimei', sinoVi: 'SỨ MỆNH', meaningVi: 'Sứ mệnh', exampleJp: '歴史的使命を果たすべく立ち上がった。', exampleVi: 'Đứng lên nhằm hoàn thành sứ mệnh lịch sử.' },
      { word: '無駄', reading: 'むだ', romaji: 'muda', sinoVi: 'VÔ ĐÀ', meaningVi: 'Lãng phí', exampleJp: '一円たりとも無駄にはしない。', exampleVi: 'Dù chỉ một yên cũng không lãng phí.' },
      { word: '職権', reading: 'しょっけん', romaji: 'shokken', sinoVi: 'CHỨC QUYỀN', meaningVi: 'Chức quyền', exampleJp: '職権乱用は公務員にあるまじき行為だ。', exampleVi: 'Lạm dụng chức quyền là điều không thể tha thứ ở công chức.' },
      { word: '勝利', reading: 'しょうり', romaji: 'shouri', sinoVi: 'THẮNG LỢI', meaningVi: 'Chiến thắng', exampleJp: '勝利を掴まんがため厳しい練習に耐えた。', exampleVi: 'Cốt để giành chiến thắng đã chịu đựng tập luyện gian khổ.' },
      { word: '解決策', reading: 'かいけつさく', romaji: 'kaiketsusaku', sinoVi: 'GIẢI QUYẾT SÁCH', meaningVi: 'Giải pháp', exampleJp: '最善の解決策を見出すべく議論した。', exampleVi: 'Thảo luận nhằm tìm ra giải pháp tối ưu.' },
      { word: '猶予', reading: 'ゆうよ', romaji: 'yuuyo', sinoVi: 'DO DỰ', meaningVi: 'Gia hạn, chần chừ', exampleJp: '一刻たりとも猶予はない。', exampleVi: 'Không có thời gian chần chừ dù chỉ một giây.' },
      { word: '不正', reading: 'ふせい', romaji: 'fusei', sinoVi: 'BẤT CHÍNH', meaningVi: 'Gian lận, bất chính', exampleJp: '医師としてあるまじき不正行為。', exampleVi: 'Hành vi bất chính không thể chấp nhận ở người thầy thuốc.' },
      { word: '貫く', reading: 'つらぬく', romaji: 'tsuranuku', sinoVi: 'QUÁN', meaningVi: 'Xuyên suốt, giữ vững', exampleJp: '信念を貫かんがために孤立を恐れなかった。', exampleVi: 'Cốt để giữ vững niềm tin nên không sợ bị cô lập.' },
      { word: '一滴', reading: 'いってき', romaji: 'itteki', sinoVi: 'NHẤT TRÍCH', meaningVi: 'Một giọt', exampleJp: '水一滴たりとも残さなかった。', exampleVi: 'Không để sót lại dù chỉ một giọt nước.' },
      { word: '志', reading: 'こころざし', romaji: 'kokorozashi', sinoVi: 'CHÍ', meaningVi: 'Chí hướng, lý tưởng', exampleJp: '高い志を実現すべく留学を決意した。', exampleVi: 'Quyết tâm du học để hiện thực hóa hoài bão lớn.' },
    ],
    grammar: [
      {
        pattern: '〜んがため（に）',
        meaningVi: 'Cốt để / Chỉ nhằm mục đích (rất quyết liệt, văn ngôn cổ)',
        structure: 'Vない(bỏ ない) + んがため(に) | する -> せんがために',
        explanation:
          'Bản chất: Phiên bản cổ điển cực mạnh của ために — thể hiện quyết tâm bất chấp gian nan hoặc làm bất cứ giá nào chỉ vì mục đích X.',
        examples: [
          { jp: '自由を得んがために、多くの人々が戦った。', vi: 'Cốt để giành lại tự do, rất nhiều người đã chiến đấu.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia đúng thể văn cổ: 夢を（　）、海外へ渡った。',
            options: ['実現せんがため', '実現しないがため', '実現するまじき', '実現したりとも'],
            correctAnswer: '実現せんがため',
            explanation: 'する chia thành せ + んがため -> 実現せんがため.',
          },
        ],
      },
      {
        pattern: '〜べく',
        meaningVi: 'Nhằm mục đích để / Để thực hiện (mục tiêu cao đẹp/tích cực)',
        structure: 'Vる + べく | する -> すべく / するべく',
        explanation:
          'Bản chất: Tương đương 〜ために nhưng súc tích và trang trọng kiểu văn viết, báo chí, tự truyện.',
        examples: [
          { jp: '新記録を出すべく、毎日トレーニングを重ねている。', vi: 'Nhằm lập kỷ lục mới, mỗi ngày tôi đều tích lũy tập luyện.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền mẫu mục đích súc tích N1: 真相を解明（　）、調査委員会が立ち上げられた。',
            options: ['すべく', 'まじき', 'たりとも', 'ごとき'],
            correctAnswer: 'すべく',
            explanation: 'Nhằm làm sáng tỏ chân tướng -> 解明すべく.',
          },
        ],
      },
      {
        pattern: '〜まじき',
        meaningVi: 'Tuyệt đối không được phép / Không xứng với tư cách (bổ nghĩa cho N)',
        structure: 'Vる + まじき + N | する -> するまじき / すまじき',
        explanation:
          'Bản chất: Kết án gay gắt hành vi đi ngược hoàn toàn với đạo đức nghề nghiệp (例: 教師にあるまじき行為, 許すまじき犯罪).',
        examples: [
          { jp: '部下の失敗を隠すとは、リーダーとしてあるまじき態度だ。', vi: 'Che giấu lỗi của cấp dưới là thái độ tuyệt đối không nên có ở một lãnh đạo.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án chuẩn N1: 患者の秘密を漏らすのは、医師としてある（　）行為だ。',
            options: ['まじき', 'べく', 'んがため', 'たりとも'],
            correctAnswer: 'まじき',
            explanation: 'あるまじき行為 (hành vi tuyệt đối không được phép của nghề bác sĩ).',
          },
        ],
      },
      {
        pattern: '〜たりとも',
        meaningVi: 'Dù chỉ (1 đơn vị nhỏ nhất: 1 người, 1 phút, 1 yên) cũng không...',
        structure: '[Số từ nhỏ nhất: 一日・一分・一円] + たりとも〜ない',
        explanation:
          'Bản chất: Nhấn mạnh tính tuyệt đối không nhân nhượng, không có ngoại lệ dù là chi tiết bé nhất.',
        examples: [
          { jp: '本番まで時間が少ないので、一瞬たりとも油断できない。', vi: 'Đến lúc thi thật thời gian ít lắm nên dù chỉ một khoảnh khắc cũng không thể lơ là.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu nhấn mạnh N1: 大切な試合に向けて、一日（　）練習を休めない。',
            options: ['たりとも', 'まじき', 'べく', 'ごとき'],
            correctAnswer: 'たりとも',
            explanation: 'Dù chỉ 1 ngày cũng không nghỉ tập -> 一日たりとも〜ない.',
          },
        ],
      },
    ],
  },
];

