import { ExerciseType, JlptLevel } from '@prisma/client';
import type { CurriculumLessonSeed } from './types';

export const N5_LESSONS_1_13: CurriculumLessonSeed[] = [
  {
    level: JlptLevel.N5,
    order: 1,
    slug: 'n5-bai-01',
    title: 'Bài 01: Chào hỏi & giới thiệu bản thân',
    summary: 'Mẫu câu danh từ A は B です, phủ định, câu hỏi và trợ từ も・の.',
    isPro: false,
    objectives: [
      'Giới thiệu tên, quốc tịch, nghề nghiệp bằng A は B です',
      'Đặt câu hỏi nghi vấn với か và câu trả lời はい / いいえ',
      'Sử dụng trợ từ も (cũng) và の (thuộc về)',
    ],
    cultureTip: 'Khi lần đầu gặp mặt, người Nhật cúi chào khoảng 15–30 độ và nói はじめまして.',
    dialogue: [
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'はじめまして。わたしはミンです。' }],
        romaji: 'Hajimemashite. Watashi wa Min desu.',
        meaningVi: 'Rất vui được làm quen. Tôi là Minh.',
      },
      {
        speaker: 'Tanaka',
        segments: [
          { text: '田中', reading: 'たなか' },
          { text: 'です。' },
          { text: '学生', reading: 'がくせい' },
          { text: 'ですか。' },
        ],
        romaji: 'Tanaka desu. Gakusei desu ka?',
        meaningVi: 'Tôi là Tanaka. Bạn là sinh viên phải không?',
      },
    ],
    vocabulary: [
      { word: 'わたし', reading: 'わたし', romaji: 'watashi', sinoVi: 'TƯ', meaningVi: 'Tôi', exampleJp: 'わたしはベトナム人です。', exampleVi: 'Tôi là người Việt Nam.' },
      { word: 'あなた', reading: 'あなた', romaji: 'anata', sinoVi: '', meaningVi: 'Bạn, anh/chị', exampleJp: 'あなたは学生ですか。', exampleVi: 'Bạn có phải là sinh viên không?' },
      { word: 'あの人', reading: 'あのひと', romaji: 'ano hito', sinoVi: 'NHÂN', meaningVi: 'Người kia', exampleJp: 'あの人は先生です。', exampleVi: 'Người kia là giáo viên.' },
      { word: '学生', reading: 'がくせい', romaji: 'gakusei', sinoVi: 'HỌC SINH', meaningVi: 'Học sinh, sinh viên', exampleJp: 'わたしは学生です。', exampleVi: 'Tôi là sinh viên.' },
      { word: '先生', reading: 'せんせい', romaji: 'sensei', sinoVi: 'TIÊN SINH', meaningVi: 'Giáo viên', exampleJp: '田中さんは先生です。', exampleVi: 'Thầy Tanaka là giáo viên.' },
      { word: '会社員', reading: 'かいしゃいん', romaji: 'kaishain', sinoVi: 'HỘI XÃ VIÊN', meaningVi: 'Nhân viên công ty', exampleJp: '父は会社員です。', exampleVi: 'Bố tôi là nhân viên công ty.' },
      { word: '医者', reading: 'いしゃ', romaji: 'isha', sinoVi: 'Y GIẢ', meaningVi: 'Bác sĩ', exampleJp: '姉は医者です。', exampleVi: 'Chị gái tôi là bác sĩ.' },
      { word: '日本', reading: 'にほん', romaji: 'nihon', sinoVi: 'NHẬT BẢN', meaningVi: 'Nhật Bản', exampleJp: '日本へ行きます。', exampleVi: 'Tôi đi Nhật Bản.' },
      { word: 'ベトナム', reading: 'べとなむ', romaji: 'betonamu', sinoVi: '', meaningVi: 'Việt Nam', exampleJp: 'ベトナムから来ました。', exampleVi: 'Tôi đến từ Việt Nam.' },
      { word: 'はじめまして', reading: 'はじめまして', romaji: 'hajimemashite', sinoVi: '', meaningVi: 'Rất vui được làm quen', exampleJp: 'はじめまして、どうぞよろしく。', exampleVi: 'Rất vui được làm quen.' },
    ],
    grammar: [
      {
        pattern: 'N1 は N2 です / じゃありません',
        meaningVi: 'N1 là N2 / N1 không phải là N2',
        structure: '[Danh từ 1] + は + [Danh từ 2] + です / じゃありません',
        explanation:
          'Trợ từ は (viết là ha nhưng luôn đọc là wa) đánh dấu chủ đề của câu. です đứng cuối câu danh từ biểu thị sự lịch sự. Dạng phủ định giao tiếp là じゃありません, còn trong văn viết trang trọng dùng ではありません.',
        examples: [
          { jp: 'わたしは学生です。', vi: 'Tôi là sinh viên.' },
          { jp: 'わたしは先生じゃありません。', vi: 'Tôi không phải là giáo viên.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ chủ đề đúng: わたし（　）ミンです。',
            hint: 'Trợ từ đứng sau chủ ngữ đọc là wa',
            options: ['は', 'を', 'が', 'に'],
            correctAnswer: 'は',
            explanation: 'は (wa) đánh dấu chủ đề của câu trong mẫu N1 は N2 です.',
          },
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn câu phủ định đúng: "Tôi không phải là bác sĩ."',
            options: [
              'わたしは医者じゃありません。',
              'わたしは医者ですか。',
              'わたしは医者です。',
              'わたしを医者じゃありません。',
            ],
            correctAnswer: 'わたしは医者じゃありません。',
            explanation: 'Phủ định lịch sự của です là じゃありません.',
          },
        ],
      },
      {
        pattern: 'N1 は N2 ですか',
        meaningVi: 'N1 có phải là N2 không?',
        structure: '[Danh từ 1] + は + [Danh từ 2] + ですか',
        explanation:
          'Thêm trợ từ か vào cuối câu trần thuật để tạo câu hỏi Yes/No mà không cần thay đổi trật tự từ và không dùng dấu chấm hỏi khi viết chuẩn tiếng Nhật. Trả lời khẳng định dùng はい, phủ định dùng いいえ.',
        examples: [
          { jp: 'あなたは会社員ですか。', vi: 'Bạn là nhân viên công ty phải không?' },
          { jp: 'はい、会社員です。', vi: 'Vâng, tôi là nhân viên công ty.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu hỏi: あの人は先生です（　）。',
            options: ['か', 'の', 'も', 'を'],
            correctAnswer: 'か',
            explanation: 'か đặt ở cuối câu lịch sự để biến thành câu nghi vấn.',
          },
          {
            type: ExerciseType.FILL_BLANK,
            prompt: 'Gõ chữ hiragana kết thúc câu hỏi: あなたは学生です（　）。',
            hint: 'Gõ "ka"',
            options: ['か', 'は', 'の', 'も'],
            correctAnswer: 'か',
            explanation: 'Trợ từ か tạo câu hỏi xác nhận.',
          },
        ],
      },
      {
        pattern: 'N1 も N2 です / N1 の N2',
        meaningVi: 'N1 cũng là N2 / N2 thuộc về N1',
        structure: '[N1] + も + [N2] + です  |  [N1] + の + [N2]',
        explanation:
          'Trợ từ も thay thế cho は khi chủ thể có cùng thuộc tính với đối tượng đã nhắc trước đó ("cũng"). Trợ từ の nối hai danh từ với nghĩa N2 thuộc tổ chức, quốc gia hoặc sở hữu của N1.',
        examples: [
          { jp: 'ミンさんも学生です。', vi: 'Bạn Minh cũng là sinh viên.' },
          { jp: 'わたしは桜大学の学生です。', vi: 'Tôi là sinh viên trường đại học Sakura.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Tanaka là nhân viên. Lan cũng là nhân viên: ランさん（　）会社員です。',
            options: ['も', 'は', 'の', 'を'],
            correctAnswer: 'も',
            explanation: 'Trợ từ も mang nghĩa "cũng", thay thế trực tiếp cho は.',
          },
          {
            type: ExerciseType.CHOICE,
            prompt: 'Nối danh từ chỉ nơi làm việc: わたしは ABC（　）会社員です。',
            options: ['の', 'も', 'は', 'か'],
            correctAnswer: 'の',
            explanation: 'の kết nối tổ chức ABC với chức danh 会社員.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 2,
    slug: 'n5-bai-02',
    title: 'Bài 02: Đồ vật & đại từ chỉ định',
    summary: 'Phân biệt これ・それ・あれ, この・その・あの và câu hỏi なんですか.',
    isPro: false,
    objectives: [
      'Phân biệt đại từ độc lập これ・それ・あれ và tính từ chỉ định この・その・あの',
      'Hỏi tên đồ vật bằng これは何ですか',
      'Xác nhận sở hữu bằng だれのですか và そうです / ちがいます',
    ],
    cultureTip: 'Khi đưa đồ vật cho người khác ở Nhật, hãy đưa bằng hai tay.',
    dialogue: [
      {
        speaker: 'Lan',
        segments: [
          { text: 'これは' },
          { text: '日本語', reading: 'にほんご' },
          { text: 'の' },
          { text: '本', reading: 'ほん' },
          { text: 'ですか。' },
        ],
        romaji: 'Kore wa nihongo no hon desu ka?',
        meaningVi: 'Đây là sách tiếng Nhật phải không?',
      },
      {
        speaker: 'Kenji',
        segments: [{ text: 'はい、そうです。' }],
        romaji: 'Hai, sou desu.',
        meaningVi: 'Vâng, đúng vậy.',
      },
    ],
    vocabulary: [
      { word: '本', reading: 'ほん', romaji: 'hon', sinoVi: 'BẢN', meaningVi: 'Sách', exampleJp: 'これは日本語の本です。', exampleVi: 'Đây là sách tiếng Nhật.' },
      { word: '辞書', reading: 'じしょ', romaji: 'jisho', sinoVi: 'TỪ THƯ', meaningVi: 'Từ điển', exampleJp: 'それは英語の辞書です。', exampleVi: 'Đó là từ điển tiếng Anh.' },
      { word: '雑誌', reading: 'ざっし', romaji: 'zasshi', sinoVi: 'TẠP CHÍ', meaningVi: 'Tạp chí', exampleJp: 'この雑誌は面白いです。', exampleVi: 'Cuốn tạp chí này thú vị.' },
      { word: '新聞', reading: 'しんぶん', romaji: 'shinbun', sinoVi: 'TÂN VĂN', meaningVi: 'Báo giấy', exampleJp: '毎朝新聞を読みます。', exampleVi: 'Mỗi sáng tôi đọc báo.' },
      { word: 'ノート', reading: 'のーと', romaji: 'nooto', sinoVi: '', meaningVi: 'Quyển vở', exampleJp: 'ノートに漢字を書きます。', exampleVi: 'Tôi viết Kanji vào vở.' },
      { word: '鉛筆', reading: 'えんぴつ', romaji: 'enpitsu', sinoVi: 'DUYÊN BÚT', meaningVi: 'Bút chì', exampleJp: '鉛筆で書いてください。', exampleVi: 'Hãy viết bằng bút chì.' },
      { word: '時計', reading: 'とけい', romaji: 'tokei', sinoVi: 'THỜI KẾ', meaningVi: 'Đồng hồ', exampleJp: 'あれはわたしの時計です。', exampleVi: 'Kia là đồng hồ của tôi.' },
      { word: '傘', reading: 'かさ', romaji: 'kasa', sinoVi: 'TẢN', meaningVi: 'Cái ô / dù', exampleJp: 'この傘は誰のですか。', exampleVi: 'Cái ô này của ai?' },
      { word: '鞄', reading: 'かばん', romaji: 'kaban', sinoVi: '', meaningVi: 'Cặp sách, túi xách', exampleJp: 'その鞄は新しいです。', exampleVi: 'Chiếc cặp đó mới.' },
      { word: '鍵', reading: 'かぎ', romaji: 'kagi', sinoVi: 'KIỆN', meaningVi: 'Chìa khóa', exampleJp: '部屋の鍵はどこですか。', exampleVi: 'Chìa khóa phòng ở đâu?' },
    ],
    grammar: [
      {
        pattern: 'これ / それ / あれ は N です',
        meaningVi: 'Cái này / cái đó / cái kia là N',
        structure: 'これ / それ / あれ + は + [Danh từ] + です',
        explanation:
          'これ chỉ vật gần người nói, それ chỉ vật gần người nghe, あれ chỉ vật ở xa cả hai người. Ba từ này đứng một mình làm chủ ngữ (không đứng trực tiếp trước danh từ).',
        examples: [
          { jp: 'これは辞書です。', vi: 'Đây là quyển từ điển.' },
          { jp: 'あれは時計です。', vi: 'Kia là cái đồng hồ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Vật đang ở trên tay người nghe dùng từ nào?',
            options: ['それ', 'これ', 'あれ', 'この'],
            correctAnswer: 'それ',
            explanation: 'それ dùng để chỉ vật ở gần phía người nghe.',
          },
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn câu đúng nghĩa "Cái kia là cặp sách":',
            options: [
              'あれは鞄です。',
              'あの鞄です。',
              'これは鞄です。',
              'それは鞄ですか。',
            ],
            correctAnswer: 'あれは鞄です。',
            explanation: 'あれ là đại từ độc lập đứng trước trợ từ は.',
          },
        ],
      },
      {
        pattern: 'この / その / あの + N は ...',
        meaningVi: 'N này / N đó / N kia...',
        structure: 'この / その / あの + [Danh từ] + は + ...',
        explanation:
          'Khác với これ・それ・あれ, bộ ba この・その・あの BẮT BUỘC phải có danh từ đi ngay phía sau để bổ nghĩa trực tiếp cho danh từ đó.',
        examples: [
          { jp: 'この本はわたしのです。', vi: 'Quyển sách này là của tôi.' },
          { jp: 'あの傘は田中さんのです。', vi: 'Cái ô kia là của anh Tanaka.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền từ đúng trước danh từ: （　）辞書はだれのですか。',
            options: ['その', 'それ', 'あれ', 'これ'],
            correctAnswer: 'その',
            explanation: 'Trước danh từ 辞書 phải dùng この / その / あの.',
          },
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án sai ngữ pháp:',
            options: ['これは本です。', 'このは本です。', 'この本は高いです。', 'あれは誰の傘ですか。'],
            correctAnswer: 'このは本です。',
            explanation: 'この không được đứng ngay trước は mà phải kèm danh từ.',
          },
        ],
      },
      {
        pattern: 'そうです / そうじゃありません (ちがいます)',
        meaningVi: 'Đúng vậy / Không phải vậy',
        structure: 'はい、そうです。 | いいえ、そうじゃありません / ちがいます。',
        explanation:
          'Dùng để trả lời ngắn cho câu hỏi xác nhận với danh từ. Khi trả lời phủ định, いいえ、ちがいます (Không, nhầm rồi/không phải) thường được dùng tự nhiên và lịch sự hơn.',
        examples: [
          { jp: 'これはあなたの鍵ですか。— はい、そうです。', vi: 'Đây là chìa khóa của bạn à? — Vâng, đúng rồi.' },
          { jp: 'いいえ、ちがいます。ミンさんのです。', vi: 'Không, không phải. Là của Minh.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Trả lời khẳng định cho "それはノートですか。":',
            options: ['はい、そうです。', 'はい、ちがいます。', 'いいえ、そうです。', 'はい、これです。'],
            correctAnswer: 'はい、そうです。',
            explanation: 'はい、そうです là cách đáp ngắn chuẩn xác cho câu hỏi danh từ.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 3,
    slug: 'n5-bai-03',
    title: 'Bài 03: Địa điểm & chỉ phương hướng',
    summary: 'Mẫu câu ここ・そこ・あそこ, こちら・そちら・あちら và hỏi xuất xứ どちら.',
    isPro: false,
    objectives: [
      'Chỉ vị trí nơi chốn với ここ・そこ・あそこ',
      'Hỏi vị trí lịch sự bằng どちら và cách dùng お国・会社',
      'Đọc và hỏi giá tiền bằng いくらですか',
    ],
    cultureTip: 'Khi hỏi đường hoặc nơi làm việc của người mới gặp, người Nhật dùng どちら để lịch sự hơn どこ.',
    dialogue: [
      {
        speaker: 'Minh Anh',
        segments: [
          { text: 'すみません、' },
          { text: 'お手洗', reading: 'おてあらい' },
          { text: 'はどこですか。' },
        ],
        romaji: 'Sumimasen, otearai wa doko desu ka?',
        meaningVi: 'Xin lỗi, nhà vệ sinh ở đâu ạ?',
      },
      {
        speaker: 'Nhân viên',
        segments: [{ text: 'あそこです。' }],
        romaji: 'Asoko desu.',
        meaningVi: 'Ở đằng kia ạ.',
      },
    ],
    vocabulary: [
      { word: 'ここ', reading: 'ここ', romaji: 'koko', sinoVi: '', meaningVi: 'Chỗ này, ở đây', exampleJp: 'ここは教室です。', exampleVi: 'Đây là phòng học.' },
      { word: 'そこ', reading: 'そこ', romaji: 'soko', sinoVi: '', meaningVi: 'Chỗ đó, ở đó', exampleJp: 'そこは食堂です。', exampleVi: 'Đó là nhà ăn.' },
      { word: 'あそこ', reading: 'あそこ', romaji: 'asoko', sinoVi: '', meaningVi: 'Chỗ kia, ở đằng kia', exampleJp: 'エレベーターはあそこです。', exampleVi: 'Thang máy ở đằng kia.' },
      { word: '教室', reading: 'きょうしつ', romaji: 'kyoushitsu', sinoVi: 'GIÁO THẤT', meaningVi: 'Phòng học', exampleJp: '教室は二階です。', exampleVi: 'Phòng học ở tầng 2.' },
      { word: '食堂', reading: 'しょくどう', romaji: 'shokudou', sinoVi: 'THỰC ĐƯỜNG', meaningVi: 'Nhà ăn, căng tin', exampleJp: '食堂で食べます。', exampleVi: 'Tôi ăn ở nhà ăn.' },
      { word: '事務所', reading: 'じむしょ', romaji: 'jimusho', sinoVi: 'SỰ VỤ SỞ', meaningVi: 'Văn phòng', exampleJp: '事務所は一階です。', exampleVi: 'Văn phòng ở tầng 1.' },
      { word: '会議室', reading: 'かいぎしつ', romaji: 'kaigishitsu', sinoVi: 'HỘI NGHỊ THẤT', meaningVi: 'Phòng họp', exampleJp: '会議室はどこですか。', exampleVi: 'Phòng họp ở đâu?' },
      { word: '受付', reading: 'うけつけ', romaji: 'uketsuke', sinoVi: 'THỤ PHÓ', meaningVi: 'Quầy lễ tân', exampleJp: '受付で聞いてください。', exampleVi: 'Hãy hỏi ở quầy lễ tân.' },
      { word: 'お手洗い', reading: 'おてあらい', romaji: 'otearai', sinoVi: 'THỦ TẨY', meaningVi: 'Nhà vệ sinh', exampleJp: 'お手洗いはあちらです。', exampleVi: 'Nhà vệ sinh ở phía kia ạ.' },
      { word: 'いくら', reading: 'いくら', romaji: 'ikura', sinoVi: '', meaningVi: 'Bao nhiêu tiền', exampleJp: 'この鞄はいくらですか。', exampleVi: 'Cái cặp này bao nhiêu tiền?' },
    ],
    grammar: [
      {
        pattern: 'ここ / そこ / あそこ は [Địa điểm] です',
        meaningVi: 'Chỗ này / chỗ đó / chỗ kia là [địa điểm]',
        structure: 'ここ / そこ / あそこ + は + [Địa điểm] + です',
        explanation:
          'Bộ đại từ chỉ nơi chốn: ここ (nơi người nói đang đứng), そこ (nơi người nghe đứng), あそこ (nơi xa cả hai). Dạng lịch sự hơn là こちら・そちら・あちら dùng chỉ phương hướng hoặc giới thiệu công ty, trường học.',
        examples: [
          { jp: 'ここは受付です。', vi: 'Đây là quầy lễ tân.' },
          { jp: '会議室はあそこです。', vi: 'Phòng họp ở đằng kia.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chỉ văn phòng ở đằng kia (xa cả 2 người): 事務所は（　）です。',
            options: ['あそこ', 'ここ', 'そこ', 'あれ'],
            correctAnswer: 'あそこ',
            explanation: 'あそこ dùng để chỉ địa điểm xa cả người nói và người nghe.',
          },
        ],
      },
      {
        pattern: '[N] は どこ / どちら ですか',
        meaningVi: '[N] ở đâu? / thuộc công ty, đất nước nào?',
        structure: '[Danh từ] + は + どこ / どちら + ですか',
        explanation:
          'どこ hỏi địa điểm thông thường. どちら là dạng lịch sự của どこ, dùng khi hỏi phương hướng hoặc hỏi tên trường học, công ty, quê quán của người khác.',
        examples: [
          { jp: 'お国はどちらですか。', vi: 'Đất nước của bạn ở đâu ạ?' },
          { jp: '食堂はどこですか。', vi: 'Nhà ăn ở đâu?' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hỏi lịch sự tên công ty của đối tác: 会社は（　）ですか。',
            options: ['どちら', 'だれ', 'いくら', 'なん'],
            correctAnswer: 'どちら',
            explanation: 'どちら dùng hỏi tên công ty, trường học, đất nước một cách lịch sự.',
          },
        ],
      },
      {
        pattern: '[N] は いくらですか',
        meaningVi: '[N] giá bao nhiêu tiền?',
        structure: '[Danh từ / これ・それ] + は + いくらですか',
        explanation:
          'いくら là từ để hỏi giá tiền. Khi trả lời dùng [Số tiền] + 円 (えん) + です. Lưu ý cách đọc số đặc biệt như 300 (さんびゃく), 600 (ろっぴゃく), 800 (はっぴゃく).',
        examples: [
          { jp: 'この時計はいくらですか。', vi: 'Đồng hồ này bao nhiêu tiền?' },
          { jp: '二千円です。', vi: '2.000 yên ạ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hỏi giá một quyển từ điển: この辞書は（　）ですか。',
            options: ['いくら', 'どこ', 'だれ', 'なん'],
            correctAnswer: 'いくら',
            explanation: 'いくら dùng để hỏi giá cả.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 4,
    slug: 'n5-bai-04',
    title: 'Bài 04: Giờ giấc, ngày thứ & chia động từ ます',
    summary: 'Cách nói giờ phút, từ... đến... (から〜まで) và 4 thì động từ ます.',
    isPro: true,
    objectives: [
      'Nói giờ, phút và thứ trong tuần chính xác',
      'Chia 4 dạng cơ bản của động từ: ます / ません / ました / ませんでした',
      'Dùng trợ từ に sau mốc thời gian cụ thể',
    ],
    cultureTip: 'Người Nhật coi trọng đúng giờ; trễ 5 phút cũng nên nhắn báo trước.',
    dialogue: [
      {
        speaker: 'Kenji',
        segments: [
          { text: '毎日何時', reading: 'まいにちなんじ' },
          { text: 'に' },
          { text: '起', reading: 'お' },
          { text: 'きますか。' },
        ],
        romaji: 'Mainichi nanji ni okimasu ka?',
        meaningVi: 'Mỗi ngày bạn dậy lúc mấy giờ?',
      },
      {
        speaker: 'Minh Anh',
        segments: [
          { text: '6' },
          { text: '時半', reading: 'じはん' },
          { text: 'に' },
          { text: '起', reading: 'お' },
          { text: 'きます。' },
        ],
        romaji: 'Rokujihan ni okimasu.',
        meaningVi: 'Tôi dậy lúc 6 giờ rưỡi.',
      },
    ],
    vocabulary: [
      { word: '起きます', reading: 'おきます', romaji: 'okimasu', sinoVi: 'KHỞI', meaningVi: 'Thức dậy', exampleJp: '毎朝六時に起きます。', exampleVi: 'Mỗi sáng tôi dậy lúc 6 giờ.' },
      { word: '寝ます', reading: 'ねます', romaji: 'nemasu', sinoVi: 'TẨM', meaningVi: 'Đi ngủ', exampleJp: '十一時に寝ます。', exampleVi: 'Tôi đi ngủ lúc 11 giờ.' },
      { word: '働きます', reading: 'はたらきます', romaji: 'hatarakimasu', sinoVi: 'ĐỘNG', meaningVi: 'Làm việc', exampleJp: '九時から五時まで働きます。', exampleVi: 'Tôi làm từ 9 giờ đến 5 giờ.' },
      { word: '休みます', reading: 'やすみます', romaji: 'yasumimasu', sinoVi: 'HƯU', meaningVi: 'Nghỉ ngơi', exampleJp: '日曜日に休みます。', exampleVi: 'Chủ nhật tôi nghỉ.' },
      { word: '勉強します', reading: 'べんきょうします', romaji: 'benkyou shimasu', sinoVi: 'MIỄN CƯỜNG', meaningVi: 'Học tập', exampleJp: '夜日本語を勉強します。', exampleVi: 'Buổi tối tôi học tiếng Nhật.' },
      { word: '終わります', reading: 'おわります', romaji: 'owarimasu', sinoVi: 'CHUNG', meaningVi: 'Kết thúc', exampleJp: '授業は五時に終わります。', exampleVi: 'Buổi học kết thúc lúc 5 giờ.' },
      { word: '今', reading: 'いま', romaji: 'ima', sinoVi: 'KIM', meaningVi: 'Bây giờ', exampleJp: '今何時ですか。', exampleVi: 'Bây giờ là mấy giờ?' },
      { word: '毎朝', reading: 'まいあさ', romaji: 'maiasa', sinoVi: 'MỖI TRIỀU', meaningVi: 'Mỗi sáng', exampleJp: '毎朝コーヒーを飲みます。', exampleVi: 'Mỗi sáng tôi uống cà phê.' },
      { word: '昨日', reading: 'きのう', romaji: 'kinou', sinoVi: 'TẠC NHẬT', meaningVi: 'Hôm qua', exampleJp: '昨日勉強しました。', exampleVi: 'Hôm qua tôi đã học bài.' },
      { word: '明日', reading: 'あした', romaji: 'ashita', sinoVi: 'MINH NHẬT', meaningVi: 'Ngày mai', exampleJp: '明日テストがあります。', exampleVi: 'Ngày mai có bài kiểm tra.' },
    ],
    grammar: [
      {
        pattern: 'Vます / Vません / Vました / Vませんでした',
        meaningVi: 'Thì hiện tại-tương lai & quá khứ lịch sự của động từ',
        structure: 'Vます (làm) | Vません (không) | Vました (đã làm) | Vませんでした (đã không)',
        explanation:
          'Tiếng Nhật không phân biệt ngôi (tôi/bạn/anh ấy). Thì hiện tại và tương lai dùng chung đuôi ます/ません. Quá khứ đổi ます thành ました, phủ định quá khứ đổi thành ませんでした.',
        examples: [
          { jp: '昨日、九時間働きました。', vi: 'Hôm qua tôi đã làm việc 9 tiếng.' },
          { jp: '日曜日は働きません。', vi: 'Chủ nhật tôi không làm việc.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia quá khứ phủ định cho 勉強します (hôm qua đã không học):',
            options: [
              '勉強しませんでした',
              '勉強しました',
              '勉強しません',
              '勉強じゃありませんでした',
            ],
            correctAnswer: '勉強しませんでした',
            explanation: 'Phủ định quá khứ của động từ lịch sự là Vませんでした.',
          },
        ],
      },
      {
        pattern: '[Mốc thời gian] に Vます',
        meaningVi: 'Làm hành động V vào lúc...',
        structure: '[Giờ / Thứ / Ngày cụ thể] + に + [Động từ]',
        explanation:
          'Trợ từ に đứng sau mốc thời gian có con số cụ thể (6時に, 月曜日に). Không dùng に sau các từ chỉ thời gian tương đối như 今日 (hôm nay), 明日 (ngày mai), 毎日 (mỗi ngày).',
        examples: [
          { jp: '毎朝六時に起きます。', vi: 'Mỗi sáng tôi dậy lúc 6 giờ.' },
          { jp: '昨日十時に寝ました。', vi: 'Hôm qua tôi ngủ lúc 10 giờ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Trường hợp nào KHÔNG được dùng trợ từ に?',
            options: ['明日（　）行きます', '七時（　）起きます', '日曜日（　）休みます', '三日（　）来ます'],
            correctAnswer: '明日（　）行きます',
            explanation: 'Sau 明日, 今日, 昨日, 毎日 không dùng trợ từ に.',
          },
        ],
      },
      {
        pattern: 'N1 から N2 まで',
        meaningVi: 'Từ N1 đến N2',
        structure: '[Thời gian/Địa điểm 1] + から + [Thời gian/Địa điểm 2] + まで',
        explanation:
          'から chỉ điểm bắt đầu (từ) và まで chỉ điểm kết thúc (đến) cho cả thời gian lẫn khoảng cách địa lý. Có thể dùng tách rời một mình hoặc đi cùng nhau.',
        examples: [
          { jp: '銀行は九時から三時までです。', vi: 'Ngân hàng làm việc từ 9 giờ đến 3 giờ.' },
          { jp: '昼休みは十二時からです。', vi: 'Giờ nghỉ trưa bắt đầu từ 12 giờ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền cặp trợ từ đúng: 授業は8時（　）11時（　）です。',
            options: ['から / まで', 'に / で', 'へ / を', 'は / も'],
            correctAnswer: 'から / まで',
            explanation: 'から (từ) ... まで (đến) dùng cho khoảng thời gian.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 5,
    slug: 'n5-bai-05',
    title: 'Bài 05: Di chuyển & phương tiện giao thông',
    summary: 'Động từ いきます・きます・かえります cùng trợ từ へ・で・と.',
    isPro: true,
    objectives: [
      'Phân biệt hướng đi いきます, hướng đến きます và trở về かえります',
      'Chỉ phương tiện di chuyển bằng で và đi bộ bằng 歩いて',
      'Chỉ người đi cùng bằng trợ từ と',
    ],
    cultureTip: 'Khi đi tàu điện ở Nhật, không nên gọi điện thoại trên toa tàu để giữ yên tĩnh.',
    dialogue: [
      {
        speaker: 'Tanaka',
        segments: [
          { text: '明日東京', reading: 'あしたとうきょう' },
          { text: 'へ' },
          { text: '行', reading: 'い' },
          { text: 'きますか。' },
        ],
        romaji: 'Ashita Toukyou e ikimasu ka?',
        meaningVi: 'Ngày mai bạn đi Tokyo à?',
      },
      {
        speaker: 'Minh Anh',
        segments: [
          { text: 'はい、' },
          { text: '電車', reading: 'でんしゃ' },
          { text: 'で' },
          { text: '行', reading: 'い' },
          { text: 'きます。' },
        ],
        romaji: 'Hai, densha de ikimasu.',
        meaningVi: 'Vâng, tôi đi bằng tàu điện.',
      },
    ],
    vocabulary: [
      { word: '行きます', reading: 'いきます', romaji: 'ikimasu', sinoVi: 'HÀNH', meaningVi: 'Đi', exampleJp: '京都へ行きます。', exampleVi: 'Tôi đi Kyoto.' },
      { word: '来ます', reading: 'きます', romaji: 'kimasu', sinoVi: 'LAI', meaningVi: 'Đến', exampleJp: '友達が家へ来ます。', exampleVi: 'Bạn đến nhà tôi.' },
      { word: '帰ります', reading: 'かえります', romaji: 'kaerimasu', sinoVi: 'QUY', meaningVi: 'Về (nhà, nước)', exampleJp: '七時に家へ帰ります。', exampleVi: '7 giờ tôi về nhà.' },
      { word: '学校', reading: 'がっこう', romaji: 'gakkou', sinoVi: 'HỌC HIỆU', meaningVi: 'Trường học', exampleJp: '学校へ行きます。', exampleVi: 'Tôi đi đến trường.' },
      { word: '駅', reading: 'えき', romaji: 'eki', sinoVi: 'DỊCH', meaningVi: 'Nhà ga', exampleJp: '駅まで歩きます。', exampleVi: 'Tôi đi bộ ra ga.' },
      { word: '電車', reading: 'でんしゃ', romaji: 'densha', sinoVi: 'ĐIỆN XA', meaningVi: 'Tàu điện', exampleJp: '電車で行きます。', exampleVi: 'Tôi đi bằng tàu điện.' },
      { word: '飛行機', reading: 'ひこうき', romaji: 'hikouki', sinoVi: 'PHI HÀNH CƠ', meaningVi: 'Máy bay', exampleJp: '飛行機で帰国します。', exampleVi: 'Tôi về nước bằng máy bay.' },
      { word: '地下鉄', reading: 'ちかてつ', romaji: 'chikatetsu', sinoVi: 'ĐỊA HẠ THIẾT', meaningVi: 'Tàu điện ngầm', exampleJp: '地下鉄が便利です。', exampleVi: 'Tàu điện ngầm rất tiện.' },
      { word: '友達', reading: 'ともだち', romaji: 'tomodachi', sinoVi: 'HỮU ĐẠT', meaningVi: 'Bạn bè', exampleJp: '友達と行きます。', exampleVi: 'Tôi đi cùng bạn.' },
      { word: '一人で', reading: 'ひとりで', romaji: 'hitoride', sinoVi: 'NHẤT NHÂN', meaningVi: 'Một mình', exampleJp: '一人で行きました。', exampleVi: 'Tôi đã đi một mình.' },
    ],
    grammar: [
      {
        pattern: '[Địa điểm] へ 行きます / 来ます / 帰ります',
        meaningVi: 'Đi đến / đến / về [địa điểm]',
        structure: '[Địa điểm] + へ + 行きます / 来ます / 帰ります',
        explanation:
          'Trợ từ へ (viết là he, đọc là e) chỉ phương hướng di chuyển tới địa điểm đích. Phủ định toàn bộ bằng どこへも行きません (không đi đâu cả).',
        examples: [
          { jp: '来月日本へ行きます。', vi: 'Tháng sau tôi sẽ đi Nhật.' },
          { jp: '日曜日どこへも行きませんでした。', vi: 'Chủ nhật tôi chẳng đi đâu cả.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn câu đúng nghĩa "Hôm qua tôi đã không đi đâu cả":',
            options: [
              '昨日どこへも行きませんでした。',
              '昨日どこへ行きましたか。',
              '昨日どこかへ行きませんでした。',
              '昨日どこへも行きます。',
            ],
            correctAnswer: '昨日どこへも行きませんでした。',
            explanation: 'Từ hỏi + も + động từ phủ định diễn tả phủ định hoàn toàn.',
          },
        ],
      },
      {
        pattern: '[Phương tiện] で 行きます',
        meaningVi: 'Đi bằng phương tiện gì',
        structure: '[Phương tiện] + で + [Động từ di chuyển]',
        explanation:
          'Trợ từ で đặt sau danh từ chỉ phương tiện giao thông (電車で, バスで). Riêng trường hợp đi bộ dùng từ cố định 歩いて (arui te) chứ không dùng で.',
        examples: [
          { jp: '地下鉄で会社へ行きます。', vi: 'Tôi đi công ty bằng tàu điện ngầm.' },
          { jp: '駅から歩いて帰ります。', vi: 'Tôi đi bộ từ ga về nhà.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ đúng: 飛行機（　）日本へ来ました。',
            options: ['で', 'へ', 'に', 'を'],
            correctAnswer: 'で',
            explanation: 'で đặt sau phương tiện giao thông (飛行機).',
          },
        ],
      },
      {
        pattern: '[Người] と Vます',
        meaningVi: 'Làm hành động V cùng với [ai]',
        structure: '[Người / Động vật] + と + [Động từ]',
        explanation:
          'Trợ từ と đi với người cùng thực hiện hành động ("cùng với"). Nếu làm một mình dùng phó từ 一人で (không thêm と).',
        examples: [
          { jp: '友達と京都へ行きました。', vi: 'Tôi đã đi Kyoto cùng bạn.' },
          { jp: '一人で東京へ行きます。', vi: 'Tôi đi Tokyo một mình.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ chỉ người đi cùng: 家族（　）旅行します。',
            options: ['と', 'で', 'を', 'へ'],
            correctAnswer: 'と',
            explanation: 'と mang nghĩa "cùng với" ai đó.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 6,
    slug: 'n5-bai-06',
    title: 'Bài 06: Hành động hằng ngày & rủ rê',
    summary: 'Tân ngữ を, địa điểm diễn ra hành động で và mẫu câu rủ rê ませんか・ましょう.',
    isPro: true,
    objectives: [
      'Dùng trợ từ を cho tân ngữ trực tiếp và phân biệt với で',
      'Phân biệt 何 (なに) và なん trong câu hỏi',
      'Biết cách mời rủ lịch sự bằng ～ませんか và hưởng ứng bằng ～ましょう',
    ],
    cultureTip: 'Vませんか thể hiện sự tôn trọng lựa chọn của đối phương hơn Vましょう.',
    dialogue: [
      {
        speaker: 'Kenji',
        segments: [
          { text: 'いっしょに' },
          { text: '昼', reading: 'ひる' },
          { text: 'ご飯', reading: 'ごはん' },
          { text: 'を' },
          { text: '食', reading: 'た' },
          { text: 'べませんか。' },
        ],
        romaji: 'Issho ni hirugohan o tabemasen ka?',
        meaningVi: 'Cùng đi ăn trưa không?',
      },
      {
        speaker: 'Minh Anh',
        segments: [
          { text: 'ええ、' },
          { text: '食', reading: 'た' },
          { text: 'べましょう。' },
        ],
        romaji: 'Ee, tabemashou.',
        meaningVi: 'Vâng, cùng ăn nhé!',
      },
    ],
    vocabulary: [
      { word: '食べます', reading: 'たべます', romaji: 'tabemasu', sinoVi: 'THỰC', meaningVi: 'Ăn', exampleJp: '朝ごはんを食べます。', exampleVi: 'Tôi ăn sáng.' },
      { word: '飲みます', reading: 'のみます', romaji: 'nomimasu', sinoVi: 'ẨM', meaningVi: 'Uống', exampleJp: '水を飲みます。', exampleVi: 'Tôi uống nước.' },
      { word: '見ます', reading: 'みます', romaji: 'mimasu', sinoVi: 'KIẾN', meaningVi: 'Xem, nhìn', exampleJp: '映画を見ます。', exampleVi: 'Tôi xem phim.' },
      { word: '聞きます', reading: 'ききます', romaji: 'kikimasu', sinoVi: 'VĂN', meaningVi: 'Nghe, hỏi', exampleJp: '音楽を聞きます。', exampleVi: 'Tôi nghe nhạc.' },
      { word: '読みます', reading: 'よみます', romaji: 'yomimasu', sinoVi: 'ĐỘC', meaningVi: 'Đọc', exampleJp: '本を読みます。', exampleVi: 'Tôi đọc sách.' },
      { word: '書きます', reading: 'かきます', romaji: 'kakimasu', sinoVi: 'THƯ', meaningVi: 'Viết, vẽ', exampleJp: '手紙を書きます。', exampleVi: 'Tôi viết thư.' },
      { word: '買います', reading: 'かいます', romaji: 'kaimasu', sinoVi: 'MÃI', meaningVi: 'Mua', exampleJp: 'スーパーで野菜を買います。', exampleVi: 'Tôi mua rau ở siêu thị.' },
      { word: '撮ります', reading: 'とります', romaji: 'torimasu', sinoVi: 'TOÁT', meaningVi: 'Chụp (ảnh)', exampleJp: '写真を撮ります。', exampleVi: 'Tôi chụp ảnh.' },
      { word: '水', reading: 'みず', romaji: 'mizu', sinoVi: 'THỦY', meaningVi: 'Nước', exampleJp: '冷たい水を飲みます。', exampleVi: 'Tôi uống nước mát.' },
      { word: '映画', reading: 'えいが', romaji: 'eiga', sinoVi: 'ẢNH HỌA', meaningVi: 'Phim điện ảnh', exampleJp: '週末映画を見ます。', exampleVi: 'Cuối tuần tôi xem phim.' },
    ],
    grammar: [
      {
        pattern: 'N を Vます',
        meaningVi: 'Thực hiện hành động V lên đối tượng N',
        structure: '[Danh từ tân ngữ] + を + [Ngoại động từ]',
        explanation:
          'Trợ từ を (đọc là o) gắn vào danh từ chịu tác động trực tiếp của hành động (ăn cơm, uống nước, đọc sách). Khi hỏi "làm gì" dùng 何をしますか (nani o shimasu ka).',
        examples: [
          { jp: 'パンと卵を食べます。', vi: 'Tôi ăn bánh mì và trứng.' },
          { jp: '日曜日何をしますか。', vi: 'Chủ nhật bạn làm gì?' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ thích hợp: 毎日コーヒー（　）飲みます。',
            options: ['を', 'は', 'で', 'へ'],
            correctAnswer: 'を',
            explanation: '飲みます tác động lên tân ngữ コーヒー nên dùng を.',
          },
        ],
      },
      {
        pattern: '[Địa điểm] で Vます',
        meaningVi: 'Làm hành động V tại [địa điểm]',
        structure: '[Danh từ địa điểm] + で + [Động từ hành động]',
        explanation:
          'Trợ từ で chỉ nơi diễn ra hành động (mua đồ ở siêu thị, học ở thư viện). Tránh nhầm lẫn với へ (chỉ hướng đi) hay に (chỉ sự tồn tại ở bài 10).',
        examples: [
          { jp: '図書館で本を読みます。', vi: 'Tôi đọc sách ở thư viện.' },
          { jp: 'デパートで靴を買いました。', vi: 'Tôi đã mua giày ở trung tâm thương mại.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ nơi chốn: レストラン（　）晩ごはんを食べます。',
            options: ['で', 'へ', 'を', 'と'],
            correctAnswer: 'で',
            explanation: 'Hành động ăn diễn ra tại nhà hàng nên dùng で.',
          },
        ],
      },
      {
        pattern: 'Vませんか / Vましょう',
        meaningVi: 'Cùng làm V không? / Chúng ta cùng làm V nhé!',
        structure: '[Động từ bỏ ます] + ませんか / ましょう',
        explanation:
          'Vませんか dùng để mời, rủ rê một cách lịch sự, nhã nhặn (tôn trọng ý kiến đối phương). Vましょう dùng để rủ nhiệt tình hoặc đồng ý hưởng ứng lời mời.',
        examples: [
          { jp: 'いっしょに映画を見ませんか。', vi: 'Cùng đi xem phim với mình không?' },
          { jp: 'ええ、見ましょう。', vi: 'Ừ, cùng xem nhé!' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Rủ bạn cùng uống trà một cách lịch sự: いっしょにお茶を（　）。',
            options: ['飲みませんか', '飲みますか', '飲みませんでした', '飲めました'],
            correctAnswer: '飲みませんか',
            explanation: 'Vませんか là mẫu mời rủ lịch sự.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 7,
    slug: 'n5-bai-07',
    title: 'Bài 07: Công cụ phương tiện & Cho – Nhận',
    summary: 'Cấu trúc で (bằng công cụ/ngôn ngữ), あげます・もらいます và もう Vました.',
    isPro: true,
    objectives: [
      'Diễn tả công cụ hoặc ngôn ngữ thực hiện hành động với で',
      'Nắm cách dùng あげます (tặng) và もらいます (nhận)',
      'Dùng もう (đã rồi) và まだです (chưa)',
    ],
    cultureTip: 'Ở Nhật, văn hóa tặng quà lưu niệm (Omiyage) sau mỗi chuyến đi rất phổ biến.',
    dialogue: [
      {
        speaker: 'Lan',
        segments: [
          { text: 'きれいな' },
          { text: '時計', reading: 'とけい' },
          { text: 'ですね。' },
        ],
        romaji: 'Kirei na tokei desu ne.',
        meaningVi: 'Đồng hồ đẹp quá nhỉ.',
      },
      {
        speaker: 'Minh Anh',
        segments: [
          { text: '誕生日に母', reading: 'たんじょうびにはは' },
          { text: 'にもらいました。' },
        ],
        romaji: 'Tanjoubi ni haha ni moraimashita.',
        meaningVi: 'Tôi nhận được từ mẹ vào dịp sinh nhật.',
      },
    ],
    vocabulary: [
      { word: 'あげます', reading: 'あげます', romaji: 'agemasu', sinoVi: 'THƯỢNG', meaningVi: 'Tặng, cho', exampleJp: '友達に花をあげます。', exampleVi: 'Tôi tặng hoa cho bạn.' },
      { word: 'もらいます', reading: 'もらいます', romaji: 'moraimasu', sinoVi: '', meaningVi: 'Nhận được', exampleJp: '先生に本をもらいました。', exampleVi: 'Tôi nhận sách từ thầy.' },
      { word: '貸します', reading: 'かします', romaji: 'kashimasu', sinoVi: 'THẢI', meaningVi: 'Cho mượn', exampleJp: '傘を貸します。', exampleVi: 'Tôi cho mượn ô.' },
      { word: '借ります', reading: 'かります', romaji: 'karimasu', sinoVi: 'TÁ', meaningVi: 'Vay, mượn', exampleJp: '図書館で本を借ります。', exampleVi: 'Tôi mượn sách ở thư viện.' },
      { word: '教えます', reading: 'おしえます', romaji: 'oshiemasu', sinoVi: 'GIÁO', meaningVi: 'Dạy, chỉ bảo', exampleJp: '日本語を教えます。', exampleVi: 'Tôi dạy tiếng Nhật.' },
      { word: '習います', reading: 'ならいます', romaji: 'naraimasu', sinoVi: 'TẬP', meaningVi: 'Học (từ ai)', exampleJp: '先生に日本語を習います。', exampleVi: 'Tôi học tiếng Nhật từ thầy.' },
      { word: '箸', reading: 'はし', romaji: 'hashi', sinoVi: 'TRỢ', meaningVi: 'Đôi đũa', exampleJp: '箸でご飯を食べます。', exampleVi: 'Tôi ăn cơm bằng đũa.' },
      { word: 'プレゼント', reading: 'ぷれぜんと', romaji: 'purezento', sinoVi: '', meaningVi: 'Món quà', exampleJp: '誕生日のプレゼントです。', exampleVi: 'Đây là quà sinh nhật.' },
      { word: 'もう', reading: 'もう', romaji: 'mou', sinoVi: '', meaningVi: 'Đã ... rồi', exampleJp: 'もう宿題をしました。', exampleVi: 'Tôi đã làm bài tập rồi.' },
      { word: 'まだ', reading: 'まだ', romaji: 'mada', sinoVi: '', meaningVi: 'Vẫn chưa', exampleJp: 'まだ食べていません。', exampleVi: 'Tôi vẫn chưa ăn.' },
    ],
    grammar: [
      {
        pattern: '[Công cụ / Ngôn ngữ] で Vます',
        meaningVi: 'Làm V bằng công cụ hoặc bằng ngôn ngữ gì',
        structure: '[Công cụ / Ngôn ngữ] + で + [Động từ]',
        explanation:
          'Ngoài nơi chốn và phương tiện đi lại, trợ từ で còn chỉ dụng cụ thực hiện (bằng đũa, bằng kéo) và ngôn ngữ giao tiếp (bằng tiếng Nhật).',
        examples: [
          { jp: '箸でうどんを食べます。', vi: 'Tôi ăn mì udon bằng đũa.' },
          { jp: '日本語でレポートを書きます。', vi: 'Tôi viết báo cáo bằng tiếng Nhật.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Nói "Từ này trong tiếng Nhật gọi là gì?": 「Cảm ơn」は日本語（　）何ですか。',
            options: ['で', 'を', 'に', 'は'],
            correctAnswer: 'で',
            explanation: 'Ngôn ngữ sử dụng dùng trợ từ で.',
          },
        ],
      },
      {
        pattern: '[Người nhận] に N を あげます / [Người cho] に N を もらいます',
        meaningVi: 'Tặng N cho ai / Nhận N từ ai',
        structure: '[Người] + に + [Vật] + を + あげます / もらいます',
        explanation:
          'Với あげます (cho/tặng), người đi kèm に là người NHẬN. Với もらいます (nhận), người đi kèm に (hoặc から nếu là tổ chức/công ty) là người CHO.',
        examples: [
          { jp: 'わたしは山田さんに花をあげました。', vi: 'Tôi đã tặng hoa cho chị Yamada.' },
          { jp: 'わたしは姉に辞書をもらいました。', vi: 'Tôi đã nhận từ điển từ chị gái.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn động từ đúng: わたしは友達（　）プレゼントを（　）。(Tôi nhận quà từ bạn)',
            options: ['に / もらいました', 'を / あげました', 'と / 借りました', 'で / 貸しました'],
            correctAnswer: 'に / もらいました',
            explanation: 'Chủ ngữ là người nhận nên dùng もらいました, người cho đi với に.',
          },
        ],
      },
      {
        pattern: 'もう Vましたか — はい、もう Vました / いいえ、まだです',
        meaningVi: 'Đã làm V chưa? — Rồi / Chưa',
        structure: 'もう + Vましたか → はい、もう + Vました / いいえ、まだです',
        explanation:
          'もう hỏi xem một việc đã hoàn thành chưa. Lưu ý khi trả lời "Chưa" tuyệt đối KHÔNG dùng いいえ、もうしません mà nói いいえ、まだです (Chưa, vẫn chưa).',
        examples: [
          { jp: 'もう昼ごはんを食べましたか。', vi: 'Bạn đã ăn trưa chưa?' },
          { jp: 'いいえ、まだです。これから食べます。', vi: 'Chưa, lát nữa tôi mới ăn.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Trả lời "Chưa" cho câu hỏi "もう荷物を送りましたか。":',
            options: ['いいえ、まだです。', 'いいえ、もうです。', 'いいえ、送りません。', 'はい、まだです。'],
            correctAnswer: 'いいえ、まだです。',
            explanation: 'Cách đáp phủ định chuẩn với もう〜ましたか là いいえ、まだです.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 8,
    slug: 'n5-bai-08',
    title: 'Bài 08: Tính từ đuôi い và tính từ đuôi な',
    summary: 'Phân loại, chia phủ định tính từ và cấu trúc どんな N / あまり〜ない.',
    isPro: true,
    objectives: [
      'Phân biệt tính từ đuôi い và tính từ đuôi な (lưu ý ngoại lệ きれい, ゆうめい)',
      'Chia dạng phủ định hiện tại của hai loại tính từ',
      'Dùng phó từ chỉ mức độ とても・あまり・どんな',
    ],
    cultureTip: 'Tính từ きれい (đẹp/sạch) và ゆうめい (nổi tiếng) tuy kết thúc bằng い nhưng là tính từ đuôi な.',
    dialogue: [
      {
        speaker: 'Kenji',
        segments: [
          { text: 'ハノイはどんな' },
          { text: '町', reading: 'まち' },
          { text: 'ですか。' },
        ],
        romaji: 'Hanoi wa donna machi desu ka?',
        meaningVi: 'Hà Nội là thành phố như thế nào?',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'にぎやかで、きれいな町です。' }],
        romaji: 'Nigiyaka de, kirei na machi desu.',
        meaningVi: 'Là thành phố nhộn nhịp và xinh đẹp.',
      },
    ],
    vocabulary: [
      { word: '大きい', reading: 'おおきい', romaji: 'ookii', sinoVi: 'ĐẠI', meaningVi: 'To, lớn', exampleJp: '大きい家ですね。', exampleVi: 'Ngôi nhà to quá nhỉ.' },
      { word: '小さい', reading: 'ちいさい', romaji: 'chiisai', sinoVi: 'TIỂU', meaningVi: 'Nhỏ, bé', exampleJp: '小さい犬です。', exampleVi: 'Con chó nhỏ.' },
      { word: '新しい', reading: 'あたらしい', romaji: 'atarashii', sinoVi: 'TÂN', meaningVi: 'Mới', exampleJp: '新しいパソコンを買いました。', exampleVi: 'Tôi đã mua máy tính mới.' },
      { word: '古い', reading: 'ふるい', romaji: 'furui', sinoVi: 'CỔ', meaningVi: 'Cũ', exampleJp: '古いお寺です。', exampleVi: 'Ngôi chùa cổ.' },
      { word: 'おいしい', reading: 'おいしい', romaji: 'oishii', sinoVi: '', meaningVi: 'Ngon', exampleJp: 'フォーはおいしいです。', exampleVi: 'Phở rất ngon.' },
      { word: '忙しい', reading: 'いそがしい', romaji: 'isogashii', sinoVi: 'MANG', meaningVi: 'Bận rộn', exampleJp: '今週は忙しくないです。', exampleVi: 'Tuần này tôi không bận.' },
      { word: '綺麗', reading: 'きれい', romaji: 'kirei', sinoVi: 'KHỈ LỆ', meaningVi: 'Đẹp, sạch sẽ', exampleJp: 'きれいな花ですね。', exampleVi: 'Bông hoa đẹp quá.' },
      { word: '静か', reading: 'しずか', romaji: 'shizuka', sinoVi: 'TĨNH', meaningVi: 'Yên tĩnh', exampleJp: '静かな所が好きです。', exampleVi: 'Tôi thích nơi yên tĩnh.' },
      { word: '親切', reading: 'しんせつ', romaji: 'shinsetsu', sinoVi: 'THÂN THIẾT', meaningVi: 'Thân thiện, tốt bụng', exampleJp: '日本人は親切です。', exampleVi: 'Người Nhật thân thiện.' },
      { word: '有名', reading: 'ゆうめい', romaji: 'yuumei', sinoVi: 'HỮU DANH', meaningVi: 'Nổi tiếng', exampleJp: 'ここは有名な山です。', exampleVi: 'Đây là ngọn núi nổi tiếng.' },
    ],
    grammar: [
      {
        pattern: 'A-い (くないです) / A-な (じゃありません)',
        meaningVi: 'Chia phủ định hiện tại cho tính từ い và な',
        structure: '[A-い bỏ い] + くないです | [A-な] + じゃありません',
        explanation:
          'Tính từ đuôi い bỏ い ở cuối và thêm くないです (ngoại lệ: いい → よくないです). Tính từ đuôi な bỏ な và thêm じゃありません giống danh từ.',
        examples: [
          { jp: 'この本は面白くないです。', vi: 'Quyển sách này không thú vị.' },
          { jp: 'あの町は静かじゃありません。', vi: 'Thị trấn kia không yên tĩnh.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia phủ định đúng của tính từ いい (tốt):',
            options: ['よくないです', 'いくないです', 'いいじゃないです', 'いらないです'],
            correctAnswer: 'よくないです',
            explanation: 'いい là tính từ bất quy tắc, luôn biến đổi từ gốc よ -> よくないです.',
          },
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia phủ định của 親切 (thân thiện - tính từ な):',
            options: ['親切じゃありません', '親切くないです', '親切なじゃありません', '親切くない'],
            correctAnswer: '親切じゃありません',
            explanation: 'Tính từ đuôi な chia phủ định là じゃありません.',
          },
        ],
      },
      {
        pattern: 'A-い + N / A-な + な + N',
        meaningVi: 'Tính từ bổ nghĩa cho danh từ',
        structure: '[Tính từ い] + N  |  [Tính từ な] + な + N',
        explanation:
          'Khi đặt trước danh từ, tính từ đuôi い giữ nguyên い (大きい家), còn tính từ đuôi な phải giữ lại chữ な ở giữa (静かな部屋, きれいな花).',
        examples: [
          { jp: '親切な先生に会いました。', vi: 'Tôi đã gặp một giáo viên tốt bụng.' },
          { jp: '新しい時計がほしいです。', vi: 'Tôi muốn có chiếc đồng hồ mới.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: ここはとても（　）レストランです。',
            options: ['有名な', '有名', '有名く', '有名い'],
            correctAnswer: '有名な',
            explanation: '有名 là tính từ đuôi な nên phải có な trước danh từ レストラン.',
          },
        ],
      },
      {
        pattern: 'とても / あまり〜ない / どんな N',
        meaningVi: 'Rất / Không ... lắm / N như thế nào?',
        structure: 'とても + Khẳng định | あまり + Phủ định | どんな + N + ですか',
        explanation:
          'とても luôn đi với câu khẳng định ("rất"). あまり BẮT BUỘC đi với động từ hoặc tính từ ở dạng PHỦ ĐỊNH ("không ... lắm"). どんな hỏi tính chất của một danh từ.',
        examples: [
          { jp: '今日のテストはあまり難しくないです。', vi: 'Bài kiểm tra hôm nay không khó lắm.' },
          { jp: '先生はどんな人ですか。', vi: 'Thầy giáo là người thế nào?' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: この映画はあまり（　）。',
            options: ['面白くないです', '面白いです', 'とても面白いです', 'な面白いです'],
            correctAnswer: '面白くないです',
            explanation: 'Phó từ あまり luôn đi kèm thể phủ định.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 9,
    slug: 'n5-bai-09',
    title: 'Bài 09: Sở thích, năng lực & nguyên nhân から',
    summary: 'Các tính từ/động từ đi với が (好き・上手・わかります・あります) và liên từ から.',
    isPro: true,
    objectives: [
      'Dùng trợ từ が với 好き, 嫌い, 上手, 下手, わかります, あります',
      'Phân biệt mức độ với よく・だいたい・少し・ぜんぜん',
      'Nối hai mệnh đề chỉ lý do bằng から (vì... nên...)',
    ],
    cultureTip: 'Khi người Nhật khen bạn 日本語が上手ですね, câu đáp khiêm tốn tự nhiên là いいえ、まだまだです.',
    dialogue: [
      {
        speaker: 'Tanaka',
        segments: [
          { text: 'スポーツが' },
          { text: '好', reading: 'す' },
          { text: 'きですか。' },
        ],
        romaji: 'Supootsu ga suki desu ka?',
        meaningVi: 'Bạn có thích thể thao không?',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'はい、サッカーが好きです。' }],
        romaji: 'Hai, sakkaa ga suki desu.',
        meaningVi: 'Vâng, tôi thích bóng đá.',
      },
    ],
    vocabulary: [
      { word: 'わかります', reading: 'わかります', romaji: 'wakarimasu', sinoVi: 'PHÂN', meaningVi: 'Hiểu, nắm được', exampleJp: '日本語が少しわかります。', exampleVi: 'Tôi hiểu tiếng Nhật một chút.' },
      { word: 'あります', reading: 'あります', romaji: 'arimasu', sinoVi: 'HỮU', meaningVi: 'Có (sở hữu)', exampleJp: '時間がありません。', exampleVi: 'Tôi không có thời gian.' },
      { word: '好き', reading: 'すき', romaji: 'suki', sinoVi: 'HẢO', meaningVi: 'Thích', exampleJp: '音楽が好きです。', exampleVi: 'Tôi thích âm nhạc.' },
      { word: '嫌い', reading: 'きらい', romaji: 'kirai', sinoVi: 'HIỀM', meaningVi: 'Ghét', exampleJp: '納豆が嫌いです。', exampleVi: 'Tôi ghét đậu tương lên men.' },
      { word: '上手', reading: 'じょうず', romaji: 'jouzu', sinoVi: 'THƯỢNG THỦ', meaningVi: 'Giỏi, khéo', exampleJp: '歌が上手ですね。', exampleVi: 'Bạn hát hay quá nhỉ.' },
      { word: '下手', reading: 'へた', romaji: 'heta', sinoVi: 'HẠ THỦ', meaningVi: 'Kém, vụng', exampleJp: '絵が下手です。', exampleVi: 'Tôi vẽ kém lắm.' },
      { word: '料理', reading: 'りょうり', romaji: 'ryouri', sinoVi: 'LIỆU LÝ', meaningVi: 'Món ăn, nấu ăn', exampleJp: '日本料理が好きです。', exampleVi: 'Tôi thích món ăn Nhật.' },
      { word: '音楽', reading: 'おんがく', romaji: 'ongaku', sinoVi: 'ÂM NHẠC', meaningVi: 'Âm nhạc', exampleJp: 'よく音楽を聞きます。', exampleVi: 'Tôi hay nghe nhạc.' },
      { word: '時間', reading: 'じかん', romaji: 'jikan', sinoVi: 'THỜI GIAN', meaningVi: 'Thời gian', exampleJp: '今日時間がありますか。', exampleVi: 'Hôm nay bạn có thời gian không?' },
      { word: '約束', reading: 'やくそく', romaji: 'yakusoku', sinoVi: 'ƯỚC THÚC', meaningVi: 'Cuộc hẹn, lời hứa', exampleJp: '友達と約束があります。', exampleVi: 'Tôi có hẹn với bạn.' },
    ],
    grammar: [
      {
        pattern: 'N が 好きです / 上手です / わかります / あります',
        meaningVi: 'Thích N / Giỏi N / Hiểu N / Có N',
        structure: '[Chủ thể] + は + [Đối tượng] + が + 好きです / 上手です / わかります',
        explanation:
          'Dù dịch sang tiếng Việt giống ngoại động từ ("thích cái gì", "hiểu cái gì"), các từ này trong tiếng Nhật luôn dùng trợ từ が thay cho を để chỉ đối tượng.',
        examples: [
          { jp: 'わたしは漢字がわかります。', vi: 'Tôi hiểu chữ Kanji.' },
          { jp: '田中さんはテニスが上手です。', vi: 'Anh Tanaka chơi tennis giỏi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ đúng: わたしは日本の音楽（　）好きです。',
            options: ['が', 'を', 'で', 'へ'],
            correctAnswer: 'が',
            explanation: '好き luôn đi với trợ từ が.',
          },
        ],
      },
      {
        pattern: 'よく / だいたい / 少し / ぜんぜん〜ない',
        meaningVi: 'Rõ / Đại khái / Một chút / Hoàn toàn không',
        structure: 'よく・少し + Khẳng định | ぜんぜん + Phủ định',
        explanation:
          'Phó từ đứng trước động từ/tính từ để diễn đạt mức độ. Riêng ぜんぜん (hoàn toàn không) và あまり (không lắm) chỉ dùng trong câu phủ định.',
        examples: [
          { jp: 'ひらがながよくわかります。', vi: 'Tôi hiểu rất rõ chữ Hiragana.' },
          { jp: 'お金がぜんぜんありません。', vi: 'Tôi chẳng có đồng tiền nào cả.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: 漢字がぜんぜん（　）。',
            options: ['わかりません', 'わかります', 'よくわかります', '少しわかります'],
            correctAnswer: 'わかりません',
            explanation: 'ぜんぜん luôn kết hợp với thể phủ định.',
          },
        ],
      },
      {
        pattern: '[Mệnh đề 1] から、[Mệnh đề 2]',
        meaningVi: 'Vì [mệnh đề 1] nên [mệnh đề 2]',
        structure: '[Lý do] + から、[Kết quả]  |  どうしてですか。— ...からです。',
        explanation:
          'から đặt ngay sau vế nguyên nhân (để thể lịch sự です/ます trước から). Khi hỏi lý do dùng どうしてですか và kết thúc câu trả lời bằng からです.',
        examples: [
          { jp: '時間がありませんから、タクシーで行きます。', vi: 'Vì không có thời gian nên tôi đi taxi.' },
          { jp: 'どうして昨日休みましたか。— 病気だったからです。', vi: 'Sao hôm qua bạn nghỉ? — Vì tôi bị ốm.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn câu nối lý do đúng: 今日は日曜日（　）、会社へ行きません。',
            options: ['ですから', 'まで', 'を', 'でも'],
            correctAnswer: 'ですから',
            explanation: 'Nối mệnh đề lý do danh từ lịch sự dùng ですから.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 10,
    slug: 'n5-bai-10',
    title: 'Bài 10: Sự tồn tại います・あります & Vị trí',
    summary: 'Phân biệt います (người/động vật) và あります (đồ vật), danh từ vị trí trên-dưới-trong-ngoài.',
    isPro: true,
    objectives: [
      'Phân biệt chính xác います (sinh vật) và あります (vật vô tri, cây cối)',
      'Đặt câu chỉ vị trí chính xác với mẫu N1 の [Vị trí] に N2 が あります',
      'Dùng や〜など để liệt kê tiêu biểu một vài thứ',
    ],
    cultureTip: 'Cây cối, hoa lá tuy sống nhưng không tự di chuyển nên tiếng Nhật dùng あります thay vì います.',
    dialogue: [
      {
        speaker: 'Minh Anh',
        segments: [
          { text: '机', reading: 'つくえ' },
          { text: 'の' },
          { text: '上', reading: 'うえ' },
          { text: 'に' },
          { text: '何', reading: 'なに' },
          { text: 'がありますか。' },
        ],
        romaji: 'Tsukue no ue ni nani ga arimasu ka?',
        meaningVi: 'Trên bàn có cái gì vậy?',
      },
      {
        speaker: 'Lan',
        segments: [{ text: '本やノートなどがあります。' }],
        romaji: 'Hon ya nooto nado ga arimasu.',
        meaningVi: 'Có sách, vở và một số thứ khác.',
      },
    ],
    vocabulary: [
      { word: 'います', reading: 'います', romaji: 'imasu', sinoVi: 'CƯ', meaningVi: 'Có, ở (người, động vật)', exampleJp: '部屋に猫がいます。', exampleVi: 'Trong phòng có con mèo.' },
      { word: 'あります', reading: 'あります', romaji: 'arimasu', sinoVi: 'HỮU', meaningVi: 'Có, ở (đồ vật, nơi chốn)', exampleJp: '駅前に銀行があります。', exampleVi: 'Trước ga có ngân hàng.' },
      { word: '上', reading: 'うえ', romaji: 'ue', sinoVi: 'THƯỢNG', meaningVi: 'Phía trên', exampleJp: '机の上に本があります。', exampleVi: 'Trên bàn có sách.' },
      { word: '下', reading: 'した', romaji: 'shita', sinoVi: 'HẠ', meaningVi: 'Phía dưới', exampleJp: '椅子の下に靴があります。', exampleVi: 'Dưới ghế có giày.' },
      { word: '前', reading: 'まえ', romaji: 'mae', sinoVi: 'TIỀN', meaningVi: 'Phía trước', exampleJp: 'ビルの前に公園があります。', exampleVi: 'Trước tòa nhà có công viên.' },
      { word: '後ろ', reading: 'うしろ', romaji: 'ushiro', sinoVi: 'HẬU', meaningVi: 'Phía sau', exampleJp: '学校の後ろに山があります。', exampleVi: 'Sau trường có ngọn núi.' },
      { word: '中', reading: 'なか', romaji: 'naka', sinoVi: 'TRUNG', meaningVi: 'Bên trong', exampleJp: '箱の中に時計があります。', exampleVi: 'Trong hộp có đồng hồ.' },
      { word: '隣', reading: 'となり', romaji: 'tonari', sinoVi: 'LÂN', meaningVi: 'Bên cạnh', exampleJp: '銀行の隣に郵便局があります。', exampleVi: 'Cạnh ngân hàng là bưu điện.' },
      { word: '猫', reading: 'ねこ', romaji: 'neko', sinoVi: 'MIÊU', meaningVi: 'Con mèo', exampleJp: '庭に猫がいます。', exampleVi: 'Ngoài sân có con mèo.' },
      { word: '犬', reading: 'いぬ', romaji: 'inu', sinoVi: 'KHUYỂN', meaningVi: 'Con chó', exampleJp: '公園に犬がいます。', exampleVi: 'Trong công viên có con chó.' },
    ],
    grammar: [
      {
        pattern: '[Nơi chốn] に [Đối tượng] が あります / います',
        meaningVi: 'Ở [nơi chốn] có [đối tượng]',
        structure: '[Địa điểm] + に + [Vật] + が あります / [Người, Động vật] + が います',
        explanation:
          'Nơi chốn tồn tại đi với trợ từ に (khác với で của hành động). Đồ vật, cây cối, sự kiện dùng あります; người và động vật dùng います.',
        examples: [
          { jp: 'あそこにコンビニがあります。', vi: 'Ở đằng kia có cửa hàng tiện lợi.' },
          { jp: '教室に学生がいます。', vi: 'Trong phòng học có sinh viên.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn câu đúng: 庭（　）白い犬（　）います。',
            options: ['に / が', 'で / を', 'へ / は', 'と / の'],
            correctAnswer: 'に / が',
            explanation: 'Nơi tồn tại dùng に, chủ thể tồn tại dùng が.',
          },
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền động từ đúng: 机の上に新しいパソコンが（　）。',
            options: ['あります', 'います', 'します', '行きます'],
            correctAnswer: 'あります',
            explanation: 'Máy tính là đồ vật vô tri nên dùng あります.',
          },
        ],
      },
      {
        pattern: '[Đối tượng] は [Nơi chốn] に あります / います',
        meaningVi: '[Đối tượng] thì ở tại [nơi chốn]',
        structure: '[Vật / Người] + は + [Địa điểm] + に + あります / います',
        explanation:
          'Khi đối tượng đã được biết trước và ta muốn nhấn mạnh vị trí của nó ở đâu, đưa đối tượng lên làm chủ đề với trợ từ は.',
        examples: [
          { jp: 'ミラーさんは今事務所にいます。', vi: 'Anh Miller hiện đang ở văn phòng.' },
          { jp: '郵便局は駅の隣にあります。', vi: 'Bưu điện ở ngay cạnh nhà ga.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành: 田中さんは会議室（　）います。',
            options: ['に', 'で', 'を', 'へ'],
            correctAnswer: 'に',
            explanation: 'Vị trí tồn tại đi với います luôn dùng trợ từ に.',
          },
        ],
      },
      {
        pattern: 'N1 や N2 など',
        meaningVi: 'N1, N2 và vân vân...',
        structure: '[N1] + や + [N2] + (など)',
        explanation:
          'Khác với と (liệt kê đầy đủ toàn bộ danh sách), や dùng để kể ra 2–3 ví dụ tiêu biểu trong số nhiều thứ và thường kết hợp thêm など ở cuối.',
        examples: [
          { jp: '鞄の中に鍵や財布などがあります。', vi: 'Trong túi có chìa khóa, ví và vài thứ khác.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Liệt kê đại diện vài đồ vật trong hộp: 箱の中にペン（　）消しゴムなどがあります。',
            options: ['や', 'と', 'も', 'の'],
            correctAnswer: 'や',
            explanation: 'や đi với など để liệt kê tượng trưng.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 11,
    slug: 'n5-bai-11',
    title: 'Bài 11: Lượng từ, đếm số lượng & tần suất',
    summary: 'Cách đếm đồ vật ひとつ〜とお, đếm người 〜人, tần suất 〜回 và thời lượng どのくらい.',
    isPro: true,
    objectives: [
      'Đếm đồ vật nói chung từ 1 đến 10 (ひとつ, ふたつ... とお)',
      'Đặt lượng từ đúng vị trí (sau trợ từ を/が, trước động từ)',
      'Hỏi thời lượng và tần suất bằng どのくらい và 何回',
    ],
    cultureTip: 'Lưu ý không dùng trợ từ の giữa lượng từ và động từ (ví dụ: りんごを三つ買います).',
    dialogue: [
      {
        speaker: 'Minh Anh',
        segments: [
          { text: '家族', reading: 'かぞく' },
          { text: 'は何人ですか。' },
        ],
        romaji: 'Kazoku wa nannin desu ka?',
        meaningVi: 'Gia đình bạn có mấy người?',
      },
      {
        speaker: 'Kenji',
        segments: [
          { text: '四人', reading: 'よにん' },
          { text: 'です。' },
        ],
        romaji: 'Yonin desu.',
        meaningVi: 'Có 4 người.',
      },
    ],
    vocabulary: [
      { word: '一つ', reading: 'ひとつ', romaji: 'hitotsu', sinoVi: 'NHẤT', meaningVi: '1 cái', exampleJp: 'みかんを一つください。', exampleVi: 'Cho tôi 1 quả quýt.' },
      { word: '二つ', reading: 'ふたつ', romaji: 'futatsu', sinoVi: 'NHỊ', meaningVi: '2 cái', exampleJp: 'りんごを二つ買いました。', exampleVi: 'Tôi mua 2 quả táo.' },
      { word: '三つ', reading: 'みっつ', romaji: 'mittsu', sinoVi: 'TAM', meaningVi: '3 cái', exampleJp: '椅子が三つあります。', exampleVi: 'Có 3 cái ghế.' },
      { word: '一人', reading: 'ひとり', romaji: 'hitori', sinoVi: 'NHẤT NHÂN', meaningVi: '1 người', exampleJp: '一人で住んでいます。', exampleVi: 'Tôi sống một mình.' },
      { word: '二人', reading: 'ふたり', romaji: 'futari', sinoVi: 'NHỊ NHÂN', meaningVi: '2 người', exampleJp: '二人で行きます。', exampleVi: 'Hai người cùng đi.' },
      { word: '一週間', reading: 'いっしゅうかん', romaji: 'isshuukan', sinoVi: 'NHẤT CHU GIAN', meaningVi: '1 tuần lễ', exampleJp: '一週間日本にいます。', exampleVi: 'Tôi ở Nhật 1 tuần.' },
      { word: '一か月', reading: 'いっかげつ', romaji: 'ikkagetsu', sinoVi: 'NHẤT CÁ NGUYỆT', meaningVi: '1 tháng', exampleJp: '一か月に二回映画を見ます。', exampleVi: 'Một tháng tôi xem phim 2 lần.' },
      { word: '一年', reading: 'いちねん', romaji: 'ichinen', sinoVi: 'NHẤT NIÊN', meaningVi: '1 năm', exampleJp: '一年日本語を勉強しました。', exampleVi: 'Tôi đã học tiếng Nhật 1 năm.' },
      { word: 'かかります', reading: 'かかります', romaji: 'kakarimasu', sinoVi: '', meaningVi: 'Tốn (thời gian, tiền bạc)', exampleJp: '駅から十分かかります。', exampleVi: 'Từ ga mất 10 phút.' },
      { word: '全部で', reading: 'ぜんぶで', romaji: 'zenbu de', sinoVi: 'TOÀN BỘ', meaningVi: 'Tổng cộng', exampleJp: '全部で五千円です。', exampleVi: 'Tổng cộng hết 5.000 yên.' },
    ],
    grammar: [
      {
        pattern: 'N を [Lượng từ] Vます',
        meaningVi: 'Làm hành động V với số lượng bao nhiêu N',
        structure: '[Danh từ] + を / が + [Lượng từ] + [Động từ]',
        explanation:
          'Lượng từ trong tiếng Nhật đặt ngay TRƯỚC động từ (không đặt giữa danh từ và trợ từ trừ khi muốn biến thành cụm danh từ với の). Hỏi số lượng vật dùng いくつ, hỏi người dùng 何人.',
        examples: [
          { jp: '切手を五枚買いました。', vi: 'Tôi đã mua 5 con tem.' },
          { jp: '会社に外国人が二人います。', vi: 'Ở công ty có 2 người nước ngoài.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn cách nói tự nhiên: "Tôi mua 3 quả táo."',
            options: [
              'りんごを三つ買います。',
              'りんごを三つを買います。',
              '三つりんごをに買います。',
              'りんごに三つ買います。',
            ],
            correctAnswer: 'りんごを三つ買います。',
            explanation: 'Lượng từ đứng sau trợ từ を và ngay trước động từ.',
          },
        ],
      },
      {
        pattern: '[Khoảng thời gian] に [Số lần] Vます',
        meaningVi: 'Làm V bao nhiêu lần trong 1 khoảng thời gian',
        structure: '[1週間 / 1か月 / 1年] + に + [Số lần] + 回 + Vます',
        explanation:
          'Trợ từ に đứng sau đơn vị thời gian chuẩn để biểu thị tần suất thực hiện hành động ("1 tuần 2 lần", "1 năm 3 lần").',
        examples: [
          { jp: '一週間に三回スポーツをします。', vi: 'Một tuần tôi chơi thể thao 3 lần.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ tần suất: 一か月（　）二回帰国します。',
            options: ['に', 'で', 'を', 'へ'],
            correctAnswer: 'に',
            explanation: 'Khoảng thời gian định kỳ dùng trợ từ に.',
          },
        ],
      },
      {
        pattern: '[Khoảng thời gian / Tiền] が かかります',
        meaningVi: 'Mất / tốn bao nhiêu thời gian hoặc tiền bạc',
        structure: '[Thời gian / Tiền] + (が) + かかります',
        explanation:
          'Động từ かかります diễn tả lượng thời gian hoặc chi phí tiêu tốn để đi đâu hay làm gì. Hỏi thời lượng dùng どのくらいかかりますか.',
        examples: [
          { jp: 'うちから会社まで電車で三十分かかります。', vi: 'Từ nhà đến công ty đi tàu mất 30 phút.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hỏi mất bao lâu từ Hà Nội đến Tokyo: 東京まで（　）かかりますか。',
            options: ['どのくらい', 'いくつ', 'いくら', 'なんにん'],
            correctAnswer: 'どのくらい',
            explanation: 'どのくらい dùng để hỏi khoảng thời gian hoặc mức độ ước lượng.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 12,
    slug: 'n5-bai-12',
    title: 'Bài 12: Quá khứ tính từ & Câu so sánh',
    summary: 'Chia quá khứ tính từ い/な, so sánh hơn より và so sánh nhất 一番.',
    isPro: true,
    objectives: [
      'Chia quá khứ khẳng định/phủ định của danh từ, tính từ な và tính từ い',
      'So sánh giữa 2 đối tượng bằng N1 は N2 より Aです',
      'So sánh từ 3 đối tượng trở lên bằng の中で〜が一番 Aです',
    ],
    cultureTip: 'Trong tiếng Nhật, câu hỏi lựa chọn giữa 2 thứ dùng mẫu A と B と どちらが...ですか.',
    dialogue: [
      {
        speaker: 'Kenji',
        segments: [{ text: '日本の夏と冬と、どちらが好きですか。' }],
        romaji: 'Nihon no natsu to fuyu to, dochira ga suki desu ka?',
        meaningVi: 'Giữa mùa hè và mùa đông của Nhật, bạn thích mùa nào hơn?',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: '冬のほうが好きです。' }],
        romaji: 'Fuyu no hou ga suki desu.',
        meaningVi: 'Tôi thích mùa đông hơn.',
      },
    ],
    vocabulary: [
      { word: '簡単', reading: 'かんたん', romaji: 'kantan', sinoVi: 'GIẢN ĐƠN', meaningVi: 'Đơn giản, dễ', exampleJp: 'テストは簡単でした。', exampleVi: 'Bài kiểm tra đã dễ.' },
      { word: '近い', reading: 'ちかい', romaji: 'chikai', sinoVi: 'CẬN', meaningVi: 'Gần', exampleJp: '駅に近いです。', exampleVi: 'Gần nhà ga.' },
      { word: '遠い', reading: 'とおい', romaji: 'tooi', sinoVi: 'VIỄN', meaningVi: 'Xa', exampleJp: '空港は遠いです。', exampleVi: 'Sân bay xa.' },
      { word: '速い', reading: 'はやい', romaji: 'hayai', sinoVi: 'TỐC', meaningVi: 'Nhanh', exampleJp: '新幹線は速いです。', exampleVi: 'Tàu cao tốc rất nhanh.' },
      { word: '遅い', reading: 'おそい', romaji: 'osoi', sinoVi: 'TRÌ', meaningVi: 'Chậm, muộn', exampleJp: 'バスは電車より遅いです。', exampleVi: 'Xe buýt chậm hơn tàu điện.' },
      { word: '暑い', reading: 'あつい', romaji: 'atsui', sinoVi: 'THỬ', meaningVi: 'Nóng (thời tiết)', exampleJp: '昨日はとても暑かったです。', exampleVi: 'Hôm qua trời rất nóng.' },
      { word: '寒い', reading: 'さむい', romaji: 'samui', sinoVi: 'HÀN', meaningVi: 'Lạnh (thời tiết)', exampleJp: '北海道は寒いです。', exampleVi: 'Hokkaido rất lạnh.' },
      { word: '季節', reading: 'きせつ', romaji: 'kisetsu', sinoVi: 'QUÝ TIẾT', meaningVi: 'Mùa trong năm', exampleJp: '季節の中で春が一番好きです。', exampleVi: 'Trong các mùa tôi thích nhất mùa xuân.' },
      { word: '一番', reading: 'いちばん', romaji: 'ichiban', sinoVi: 'NHẤT PHIÊN', meaningVi: 'Nhất, số một', exampleJp: '富士山が一番高いです。', exampleVi: 'Núi Phú Sĩ cao nhất.' },
      { word: 'ずっと', reading: 'ずっと', romaji: 'zutto', sinoVi: '', meaningVi: 'Hơn hẳn, suốt', exampleJp: '東京はずっと大きいです。', exampleVi: 'Tokyo lớn hơn hẳn.' },
    ],
    grammar: [
      {
        pattern: 'Quá khứ danh từ & tính từ (でした / かったです)',
        meaningVi: 'Đã từng... / Đã không...',
        structure: '[N / A-な] + でした / じゃありませんでした | [A-い bỏ い] + かったです / くなかったです',
        explanation:
          'Danh từ và tính từ đuôi な đổi です thành でした (phủ định じゃありませんでした). Tính từ đuôi い bỏ い thêm かったです (phủ định くなかったです). Ngoại lệ いい → よかったです.',
        examples: [
          { jp: '昨日のパーティーは楽しかったです。', vi: 'Bữa tiệc hôm qua đã rất vui.' },
          { jp: '先週はあまり忙しくなかったです。', vi: 'Tuần trước tôi đã không bận lắm.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia quá khứ của 暑い (nóng): 昨日はとても（　）。',
            options: ['暑かったです', '暑いです', '暑いでした', '暑くなかった'],
            correctAnswer: '暑かったです',
            explanation: 'Tính từ đuôi い bỏ い thêm かったです để chia quá khứ khẳng định.',
          },
        ],
      },
      {
        pattern: 'N1 は N2 より Aです / A と B と どちらが Aですか',
        meaningVi: 'N1 hơn N2 / Giữa A và B cái nào hơn?',
        structure: 'N1 + は + N2 + より + Aです | [Chọn] A のほうが Aです',
        explanation:
          'より đặt sau đối tượng làm mốc so sánh ("hơn"). Khi hỏi chọn giữa 2 thứ dùng どちらが và trả lời bằng [Thứ được chọn] + のほうが + [Tính từ] です.',
        examples: [
          { jp: '飛行機は新幹線より速いです。', vi: 'Máy bay nhanh hơn tàu Shinkansen.' },
          { jp: '夏より冬のほうが涼しいです。', vi: 'Mùa đông mát hơn mùa hè.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu trả lời: 電車（　）速いです。',
            options: ['のほうが', 'より', 'がいちばん', 'の中で'],
            correctAnswer: 'のほうが',
            explanation: 'Trong câu trả lời chọn 1 trong 2, dùng [Danh từ] + のほうが.',
          },
        ],
      },
      {
        pattern: '[Nhóm] の中で [N] が 一番 Aです',
        meaningVi: 'Trong nhóm, N là nhất',
        structure: '[Phạm vi] + の中で + [Đối tượng] + が + 一番 + Aです',
        explanation:
          'So sánh nhất trong một tập hợp (từ 3 đối tượng trở lên). Từ để hỏi tương ứng với người dùng だれ, vật dùng どれ / なに, địa điểm dùng どこ, thời gian dùng いつ.',
        examples: [
          { jp: 'スポーツの中でサッカーが一番面白いです。', vi: 'Trong các môn thể thao, bóng đá thú vị nhất.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền từ đúng: 日本料理（　）、すしが一番好きです。',
            options: ['の中で', 'より', 'のほうが', 'から'],
            correctAnswer: 'の中で',
            explanation: 'Trong phạm vi tập hợp N1 dùng N1 の中で.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 13,
    slug: 'n5-bai-13',
    title: 'Bài 13: Mong muốn & Mục đích di chuyển',
    summary: 'Mẫu câu N が ほしいです, Vたいです và [Địa điểm] へ Vに 行きます.',
    isPro: true,
    objectives: [
      'Diễn tả mong muốn sở hữu đồ vật với N が ほしいです',
      'Diễn tả mong muốn hành động của bản thân với Vたいです',
      'Diễn tả mục đích của việc đi lại bằng Vます (bỏ ます) + に + 行きます',
    ],
    cultureTip: 'Không dùng trực tiếp Vたいです cho người thứ ba; người thứ ba muốn dùng Vたがっています (sẽ học kỹ hơn ở N4).',
    dialogue: [
      {
        speaker: 'Lan',
        segments: [{ text: '週末どこへ行きますか。' }],
        romaji: 'Shuumatsu doko e ikimasu ka?',
        meaningVi: 'Cuối tuần bạn đi đâu?',
      },
      {
        speaker: 'Minh Anh',
        segments: [
          { text: 'デパートへ' },
          { text: '靴', reading: 'くつ' },
          { text: 'を' },
          { text: '買', reading: 'か' },
          { text: 'いに' },
          { text: '行', reading: 'い' },
          { text: 'きます。' },
        ],
        romaji: 'Depaato e kutsu o kai ni ikimasu.',
        meaningVi: 'Tôi đến trung tâm thương mại để mua giày.',
      },
    ],
    vocabulary: [
      { word: 'ほしい', reading: 'ほしい', romaji: 'hoshii', sinoVi: 'DỤC', meaningVi: 'Muốn có (vật)', exampleJp: '新しい車がほしいです。', exampleVi: 'Tôi muốn có xe hơi mới.' },
      { word: '遊びます', reading: 'あそびます', romaji: 'asobimasu', sinoVi: 'DU', meaningVi: 'Chơi', exampleJp: '公園で遊びます。', exampleVi: 'Tôi chơi ở công viên.' },
      { word: '泳ぎます', reading: 'およぎます', romaji: 'oyogimasu', sinoVi: 'VỊNH', meaningVi: 'Bơi', exampleJp: '海で泳ぎたいです。', exampleVi: 'Tôi muốn bơi ở biển.' },
      { word: '迎えます', reading: 'むかえます', romaji: 'mukaemasu', sinoVi: 'NGHÊNH', meaningVi: 'Đón tiếp', exampleJp: '空港へ友達を迎えに行きます。', exampleVi: 'Tôi ra sân bay đón bạn.' },
      { word: '疲れます', reading: 'つかれます', romaji: 'tsukaremasu', sinoVi: 'BÌ', meaningVi: 'Mệt mỏi', exampleJp: '少し疲れました。', exampleVi: 'Tôi hơi mệt rồi.' },
      { word: '結婚します', reading: 'けっこんします', romaji: 'kekkon shimasu', sinoVi: 'KẾT HÔN', meaningVi: 'Kết hôn', exampleJp: '来年結婚したいです。', exampleVi: 'Năm sau tôi muốn kết hôn.' },
      { word: '買い物', reading: 'かいもの', romaji: 'kaimono', sinoVi: 'MÃI VẬT', meaningVi: 'Việc mua sắm', exampleJp: '街へ買い物に行きます。', exampleVi: 'Tôi ra phố mua sắm.' },
      { word: '食事', reading: 'しょくじ', romaji: 'shokuji', sinoVi: 'THỰC SỰ', meaningVi: 'Bữa ăn', exampleJp: '家族と食事に行きます。', exampleVi: 'Tôi đi ăn cùng gia đình.' },
      { word: '海', reading: 'うみ', romaji: 'umi', sinoVi: 'HẢI', meaningVi: 'Biển', exampleJp: '夏に海へ行きます。', exampleVi: 'Mùa hè tôi đi biển.' },
      { word: 'お腹がすきました', reading: 'おなかがすきました', romaji: 'onaka ga sukimashita', sinoVi: '', meaningVi: 'Đói bụng rồi', exampleJp: 'お腹がすきましたから、食べましょう。', exampleVi: 'Đói bụng rồi, ăn thôi.' },
    ],
    grammar: [
      {
        pattern: 'N が ほしいです / Vたいです',
        meaningVi: 'Muốn có N / Muốn làm V',
        structure: '[Danh từ] + が ほしいです  |  [Động từ bỏ ます] + たいです',
        explanation:
          'ほしい là tính từ đuôi い nên chia phủ định là ほしくないです. Động từ bỏ ます + たい cũng biến thành tính từ đuôi い (chia phủ định たくないです, quá khứ たかったです). Tân ngữ có thể dùng を hoặc が.',
        examples: [
          { jp: '今、冷たい水が飲みたいです。', vi: 'Bây giờ tôi muốn uống nước lạnh.' },
          { jp: 'カメラがほしいです。', vi: 'Tôi muốn có một chiếc máy ảnh.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia thể phủ định của 食べたい (không muốn ăn):',
            options: ['食べたくないです', '食べたいじゃありません', '食べませんたい', '食べなくたい'],
            correctAnswer: '食べたくないです',
            explanation: 'Vたい chia giống tính từ đuôi い: bỏ い thêm くないです.',
          },
        ],
      },
      {
        pattern: '[Địa điểm] へ [V bỏ ます / Danh động từ] に 行きます',
        meaningVi: 'Đi đến [địa điểm] để làm gì',
        structure: '[Địa điểm] + へ + [Vます bỏ ます / Danh từ hành động] + に + 行きます・来ます・帰ります',
        explanation:
          'Trợ từ に đứng giữa mục đích và động từ di chuyển (行きます, 来ます, 帰ります). Có thể dùng gốc động từ bỏ ます (買いに行く) hoặc danh từ hành động như 買い物, 食事, 散歩.',
        examples: [
          { jp: '日本へ美術の勉強に来ました。', vi: 'Tôi đến Nhật để học mỹ thuật.' },
          { jp: 'レストランへご飯を食べに行きます。', vi: 'Tôi đến nhà hàng để ăn cơm.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: 図書館へ本を（　）行きます。',
            options: ['借りに', '借りるに', '借りてに', '借りたに'],
            correctAnswer: '借りに',
            explanation: 'Động từ 借ります bỏ ます còn 借り + に + 行きます.',
          },
        ],
      },
      {
        pattern: 'どこか / なにか (Phạm vi bất định)',
        meaningVi: 'Một nơi nào đó / một cái gì đó',
        structure: 'どこか (ở đâu đó) / なにか (cái gì đó) + Khẳng định',
        explanation:
          'Từ để hỏi + か tạo nghĩa bất định (một nơi nào đó, cái gì đó). Lưu ý khi đi kèm trợ từ を・に・へ thì hay lược bỏ を/に hoặc đặt か trước へ (どこかへ).',
        examples: [
          { jp: '夏休みにどこかへ行きたいです。', vi: 'Kỳ nghỉ hè tôi muốn đi đâu đó.' },
          { jp: 'なにか飲みたいです。', vi: 'Tôi muốn uống thứ gì đó.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành: お腹がすきましたね。（　）食べに行きませんか。',
            options: ['なにか', 'なにも', 'どこも', 'だれも'],
            correctAnswer: 'なにか',
            explanation: 'なにか dùng trong câu mời khẳng định ("ăn cái gì đó").',
          },
        ],
      },
    ],
  },
];

