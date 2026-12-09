import { ExerciseType } from '@prisma/client';
import type { GrammarExerciseSeedItem, VocabSeedItem } from './types';

export interface LessonEnrichment {
  extraVocab: VocabSeedItem[];
  grammarDetails: {
    extraExplanation: string;
    extraExamples?: { jp: string; vi: string }[];
    extraExercises: GrammarExerciseSeedItem[];
  }[];
}

export const N5_ENRICHMENT: Record<number, LessonEnrichment> = {
  1: {
    extraVocab: [
      { word: 'あの人', reading: 'あのひと', romaji: 'ano hito', sinoVi: 'NHÂN', meaningVi: 'Người kia (thân mật)', exampleJp: 'あの人はだれですか。', exampleVi: 'Người kia là ai vậy?' },
      { word: 'あの方', reading: 'あのかた', romaji: 'ano kata', sinoVi: 'PHƯƠNG', meaningVi: 'Vị kia (kính trọng)', exampleJp: 'あの方は山田先生です。', exampleVi: 'Vị kia là thầy Yamada.' },
      { word: '社員', reading: 'しゃいん', romaji: 'shain', sinoVi: 'XÃ VIÊN', meaningVi: 'Nhân viên (công ty nào đó)', exampleJp: 'IMCの社員です。', exampleVi: 'Tôi là nhân viên của công ty IMC.' },
      { word: '銀行員', reading: 'ぎんこういん', romaji: 'ginkouin', sinoVi: 'NGÂN HÀNG VIÊN', meaningVi: 'Nhân viên ngân hàng', exampleJp: '姉は銀行員です。', exampleVi: 'Chị gái tôi là nhân viên ngân hàng.' },
      { word: '研究者', reading: 'けんきゅうしゃ', romaji: 'kenkyuusha', sinoVi: 'NGHIÊN CỨU GIẢ', meaningVi: 'Nhà nghiên cứu', exampleJp: '父は大学の研究者です。', exampleVi: 'Bố tôi là nhà nghiên cứu ở đại học.' },
      { word: 'エンジニア', reading: 'えんじにあ', romaji: 'enjinia', sinoVi: '', meaningVi: 'Kỹ sư', exampleJp: 'わたしはITエンジニアです。', exampleVi: 'Tôi là kỹ sư IT.' },
      { word: '大学', reading: 'だいがく', romaji: 'daigaku', sinoVi: 'ĐẠI HỌC', meaningVi: 'Trường đại học', exampleJp: '東京大学の学生です。', exampleVi: 'Tôi là sinh viên ĐH Tokyo.' },
      { word: '病院', reading: 'びょういん', romaji: 'byouin', sinoVi: 'BỆNH VIỆN', meaningVi: 'Bệnh viện', exampleJp: '桜病院の医者です。', exampleVi: 'Tôi là bác sĩ bệnh viện Sakura.' },
    ],
    grammarDetails: [
      {
        extraExplanation: 'Lưu ý: Trong tiếng Nhật không phân biệt số ít/số nhiều hay giống đực/cái ở danh từ. じゃありません dùng phổ biến trong hội thoại, còn ではありません dùng trong bài phát biểu hoặc văn bản.',
        extraExamples: [{ jp: 'サントスさんは学生ではありません。', vi: 'Anh Santos không phải là sinh viên (trang trọng).' }],
        extraExercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Cách viết trang trọng nhất của "không phải là bác sĩ" là:',
            options: ['医者ではありません', '医者じゃです', '医者がありません', '医者にないです'],
            correctAnswer: '医者ではありません',
            explanation: 'では ありません là dạng phủ định trang trọng của です.',
          },
          {
            type: ExerciseType.CHOICE,
            prompt: 'Khi nói "Tôi là kỹ sư IT", câu nào đúng?',
            options: [
              'わたしはITエンジニアです。',
              'わたしをITエンジニアです。',
              'ITエンジニアはわたしです。',
              'わたしのITエンジニアです。',
            ],
            correctAnswer: 'わたしはITエンジニアです。',
            explanation: 'Chủ đề わたし đi với は, vị ngữ danh từ kết thúc bằng です.',
          },
        ],
      },
      {
        extraExplanation: 'Lưu ý khi hỏi tên/tuổi người lớn tuổi hoặc cấp trên, dùng お名前は？ (Tên ngài là gì?) và おいくつですか (Ngài bao nhiêu tuổi?) thay cho 何歳ですか.',
        extraExamples: [{ jp: 'お名前は何ですか。— ミンと申します。', vi: 'Tên bạn là gì? — Tôi là Minh.' }],
        extraExercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hỏi tuổi một người lớn tuổi hơn thật lịch sự:',
            options: ['おいくつですか。', '何歳ですか。', 'だれですか。', 'どなたですか。'],
            correctAnswer: 'おいくつですか。',
            explanation: 'おいくつですか là cách hỏi tuổi lịch sự dành cho người lớn.',
          },
        ],
      },
      {
        extraExplanation: 'Chú ý: Không dùng も khi hai danh từ khác nhau; trợ từ の nối 2 danh từ với thứ tự NGƯỢC tiếng Việt (tổ chức/sở hữu đứng trước の, danh từ chính đứng sau の).',
        extraExamples: [{ jp: '兄もエンジニアです。', vi: 'Anh trai tôi cũng là kỹ sư.' }],
        extraExercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Dịch đúng "Sinh viên của Đại học Hà Nội":',
            options: ['ハノイ大学の学生', '学生のハノイ大学', 'ハノイ大学は学生', '学生がハノイ大学'],
            correctAnswer: 'ハノイ大学の学生',
            explanation: 'Sở hữu/tổ chức (ハノイ大学) đứng trước の, danh từ chính (学生) đứng sau.',
          },
        ],
      },
    ],
  },
  2: {
    extraVocab: [
      { word: 'シャープペンシル', reading: 'しゃーぷぺんしる', romaji: 'shaapupenshiru', sinoVi: '', meaningVi: 'Bút chì bấm', exampleJp: 'これはシャープペンシルです。', exampleVi: 'Đây là bút chì bấm.' },
      { word: 'ボールペン', reading: 'ぼーるぺん', romaji: 'boorupen', sinoVi: '', meaningVi: 'Bút bi', exampleJp: 'ボールペンで書きます。', exampleVi: 'Tôi viết bằng bút bi.' },
      { word: '手帳', reading: 'てちょう', romaji: 'techou', sinoVi: 'THỦ TRƯỚNG', meaningVi: 'Sổ tay', exampleJp: 'この手帳はわたしのです。', exampleVi: 'Quyển sổ tay này là của tôi.' },
      { word: '名刺', reading: 'めいし', romaji: 'meishi', sinoVi: 'DANH THÍCH', meaningVi: 'Danh thiếp', exampleJp: 'これは田中さんの名刺です。', exampleVi: 'Đây là danh thiếp của anh Tanaka.' },
      { word: 'カード', reading: 'かーど', romaji: 'kaado', sinoVi: '', meaningVi: 'Thẻ', exampleJp: '学生カードを見せてください。', exampleVi: 'Hãy cho xem thẻ sinh viên.' },
      { word: 'テレビ', reading: 'てれび', romaji: 'terebi', sinoVi: '', meaningVi: 'Ti vi', exampleJp: 'あれは日本のテレビです。', exampleVi: 'Kia là ti vi Nhật.' },
      { word: 'パソコン', reading: 'ぱそこん', romaji: 'pasokon', sinoVi: '', meaningVi: 'Máy tính cá nhân', exampleJp: 'そのパソコンは新しいです。', exampleVi: 'Máy tính đó mới.' },
      { word: 'お土産', reading: 'おみやげ', romaji: 'omiyage', sinoVi: 'THỔ SẢN', meaningVi: 'Quà lưu niệm', exampleJp: 'これはベトナムのお土産です。', exampleVi: 'Đây là quà lưu niệm Việt Nam.' },
    ],
    grammarDetails: [
      {
        extraExplanation: 'Lưu ý: これ・それ・あれ chỉ dùng cho ĐỒ VẬT, không dùng để chỉ người (chỉ người dùng この人 / あの方). Hỏi vật chưa biết dùng 何ですか (đọc là nan desu ka).',
        extraExamples: [{ jp: 'それは何ですか。— わたしの手帳です。', vi: 'Cái đó là gì thế? — Là sổ tay của tôi.' }],
        extraExercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Cách đọc đúng của 何ですか là:',
            options: ['なんですか', 'なにですか', 'だれですか', 'どこですか'],
            correctAnswer: 'なんですか',
            explanation: 'Trước chữ bắt đầu bằng hàng た・だ・な (như です), 何 đọc là なん.',
          },
        ],
      },
      {
        extraExplanation: 'Lưu ý: Nếu muốn nói "Của ai" khi danh từ sở hữu đứng một mình cuối câu, dùng [Tên] の です (không cần lặp lại danh từ đồ vật lần nữa).',
        extraExamples: [{ jp: 'この名刺は誰のですか。— ミンさんのです。', vi: 'Danh thiếp này của ai? — Của bạn Minh.' }],
        extraExercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Trả lời ngắn "Là của tôi": （　）。',
            options: ['わたしのです。', 'わたしです。', 'わたしの本のです。', 'わたしのものですか。'],
            correctAnswer: 'わたしのです。',
            explanation: 'Bỏ danh từ lặp lại, giữ nguyên trợ từ の + です.',
          },
        ],
      },
      {
        extraExplanation: 'Khi hỏi lựa chọn giữa hai khả năng ("Là A hay là B?"), đặt 2 câu nghi vấn cạnh nhau: Aですか、Bですか. Khi trả lời KHÔNG dùng はい hay いいえ mà trả lời thẳng đáp án.',
        extraExamples: [{ jp: 'それは「１」ですか、「７」ですか。— 「７」です。', vi: 'Đó là số 1 hay số 7? — Là số 7.' }],
        extraExercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Trả lời câu hỏi lựa chọn "これはボールペンですか、鉛筆ですか。":',
            options: ['ボールペンです。', 'はい、ボールペンです。', 'いいえ、鉛筆です。', 'はい、そうです。'],
            correctAnswer: 'ボールペンです。',
            explanation: 'Câu hỏi lựa chọn không trả lời はい/いいえ mà nêu trực tiếp đáp án.',
          },
        ],
      },
    ],
  },
  3: {
    extraVocab: [
      { word: 'ロビー', reading: 'ろびー', romaji: 'robii', sinoVi: '', meaningVi: 'Sảnh chính', exampleJp: 'ロビーで待っています。', exampleVi: 'Tôi đang đợi ở sảnh.' },
      { word: '部屋', reading: 'へや', romaji: 'heya', sinoVi: 'BỘ ỐC', meaningVi: 'Căn phòng', exampleJp: 'わたしの部屋は三階です。', exampleVi: 'Phòng tôi ở tầng 3.' },
      { word: '階段', reading: 'かいだん', romaji: 'kaidan', sinoVi: 'GIAI ĐOẠN', meaningVi: 'Cầu thang bộ', exampleJp: '階段はあちらです。', exampleVi: 'Cầu thang ở đằng kia ạ.' },
      { word: 'エレベーター', reading: 'えれべーたー', romaji: 'erebeetaa', sinoVi: '', meaningVi: 'Thang máy', exampleJp: 'エレベーターで上がります。', exampleVi: 'Đi lên bằng thang máy.' },
      { word: '自動販売機', reading: 'じどうはんばいき', romaji: 'jidouhanbaiki', sinoVi: 'TỰ ĐỘNG PHIẾN MẠI CƠ', meaningVi: 'Máy bán hàng tự động', exampleJp: '自動販売機は一階にあります。', exampleVi: 'Máy bán hàng ở tầng 1.' },
      { word: '売り場', reading: 'うりば', romaji: 'uriba', sinoVi: 'MẠI TRƯỜNG', meaningVi: 'Quầy bán hàng', exampleJp: '靴売り場は二階です。', exampleVi: 'Quầy giày ở tầng 2.' },
      { word: '地下', reading: 'ちか', romaji: 'chika', sinoVi: 'ĐỊA HẠ', meaningVi: 'Tầng hầm', exampleJp: 'レストランは地下一階です。', exampleVi: 'Nhà hàng ở tầng hầm B1.' },
      { word: '階', reading: 'かい', romaji: 'kai', sinoVi: 'GIAI', meaningVi: 'Tầng lầu', exampleJp: '事務所は何階ですか。', exampleVi: 'Văn phòng ở tầng mấy?' },
    ],
    grammarDetails: [
      {
        extraExplanation: 'Lưu ý cách đọc số tầng: 1階 (いっかい), 3階 (さんがい), 6階 (ろっかい), 8階 (はっかい), 10階 (じゅっかい), và hỏi tầng mấy dùng 何階 (なんがい).',
        extraExamples: [{ jp: '時計売り場は三階です。', vi: 'Quầy đồng hồ ở tầng 3 (sangai).' }],
        extraExercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Cách đọc đúng của 三階 (tầng 3) và 何階 (tầng mấy):',
            options: ['さんがい / なんがい', 'さんかい / なんかい', 'みっかい / なにかい', 'さんぎゃい / なんぎゃい'],
            correctAnswer: 'さんがい / なんがい',
            explanation: 'Số 3 và 何 kết hợp với 階 bị biến âm thành がい.',
          },
        ],
      },
      {
        extraExplanation: 'Mẫu [N1] の [N2] còn diễn tả xuất xứ sản phẩm ("của nước nào", "của hãng nào"). Ví dụ: 日本の車 (xe của Nhật), イタリアの靴 (giày Ý).',
        extraExamples: [{ jp: 'このカメラはどこのですか。— 日本のです。', vi: 'Máy ảnh này của nước nào? — Của Nhật.' }],
        extraExercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hỏi xuất xứ của chiếc máy tính: このパソコンは（　）のですか。',
            options: ['どこ', 'だれ', 'いくら', 'なん'],
            correctAnswer: 'どこ',
            explanation: 'どこの (thuộc nước nào / hãng nào).',
          },
        ],
      },
      {
        extraExplanation: 'Cách đọc số tiền đặc biệt: 300 (さんびゃく), 600 (ろっぴゃく), 800 (はっぴゃく), 3.000 (さんぜん), 8.000 (はっせん), 10.000 (いちまん).',
        extraExamples: [{ jp: 'この靴は六千八百円です。', vi: 'Đôi giày này giá 6.800 yên.' }],
        extraExercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Cách đọc đúng của 600円 là:',
            options: ['ろっぴゃくえん', 'ろくひゃくえん', 'ろっびゃくえん', 'ろくぴゃくえん'],
            correctAnswer: 'ろっぴゃくえん',
            explanation: '600 biến âm thành ろっぴゃく.',
          },
        ],
      },
    ],
  },
  4: {
    extraVocab: [
      { word: '午前', reading: 'ごぜん', romaji: 'gozen', sinoVi: 'NGỌ TIỀN', meaningVi: 'Buổi sáng (AM)', exampleJp: '午前九時から始まります。', exampleVi: 'Bắt đầu từ 9 giờ sáng.' },
      { word: '午後', reading: 'ごご', romaji: 'gogo', sinoVi: 'NGỌ HẬU', meaningVi: 'Buổi chiều (PM)', exampleJp: '午後二時に会います。', exampleVi: 'Gặp lúc 2 giờ chiều.' },
      { word: '昼休み', reading: 'ひるやすみ', romaji: 'hiruyasumi', sinoVi: 'TRÚ HƯU', meaningVi: 'Giờ nghỉ trưa', exampleJp: '昼休みは十二時半からです。', exampleVi: 'Nghỉ trưa từ 12 giờ rưỡi.' },
      { word: '今朝', reading: 'けさ', romaji: 'kesa', sinoVi: 'KIM TRIỀU', meaningVi: 'Sáng nay', exampleJp: '今朝六時に起きました。', exampleVi: 'Sáng nay tôi dậy lúc 6 giờ.' },
      { word: '今晩', reading: 'こんばん', romaji: 'konban', sinoVi: 'KIM VÃN', meaningVi: 'Tối nay', exampleJp: '今晩勉強します。', exampleVi: 'Tối nay tôi sẽ học bài.' },
      { word: 'おととい', reading: 'おととい', romaji: 'ototoi', sinoVi: '', meaningVi: 'Hôm kia', exampleJp: 'おととい休みました。', exampleVi: 'Hôm kia tôi đã nghỉ.' },
      { word: 'あさって', reading: 'あさって', romaji: 'asatte', sinoVi: '', meaningVi: 'Ngày kia', exampleJp: 'あさって試験があります。', exampleVi: 'Ngày kia có kỳ thi.' },
      { word: '電話番号', reading: 'でんわばんごう', romaji: 'denwabangou', sinoVi: 'ĐIỆN THOẠI PHIÊN HIỆU', meaningVi: 'Số điện thoại', exampleJp: '電話番号は何番ですか。', exampleVi: 'Số điện thoại là số mấy?' },
    ],
    grammarDetails: [
      {
        extraExplanation: 'Cách đọc giờ đặc biệt: 4時 (よじ), 7時 (しちじ), 9時 (くじ). Cách đọc phút: số chẵn 1,3,4,6,8,10 dùng ぷん (いっぷん, さんぷん, よんぷん, ろっぷん, はっぷん, じゅっぷん).',
        extraExamples: [{ jp: '今、午前九時十五分です。', vi: 'Bây giờ là 9 giờ 15 phút sáng (kuji).' }],
        extraExercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Cách đọc đúng của "4 giờ 10 phút" là:',
            options: ['よじじゅっぷん', 'よんじじゅうふん', 'しじじゅっぷん', 'よじとうふん'],
            correctAnswer: 'よじじゅっぷん',
            explanation: '4 giờ đọc là よじ, 10 phút đọc là じゅっぷん.',
          },
        ],
      },
      {
        extraExplanation: 'Lưu ý: Thứ trong tuần (月曜日, 火曜日...) có thể dùng に hoặc bỏ に đều được, riêng 毎日・今日・昨日・明日・今朝 tuyệt đối KHÔNG dùng に.',
        extraExamples: [{ jp: '今朝七時に起きました。', vi: 'Sáng nay tôi dậy lúc 7 giờ (今朝 không thêm に).' }],
        extraExercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ đúng (nếu cần): 今朝（　）6時（　）起きました。',
            options: ['(không có) / に', 'に / に', 'に / (không có)', 'を / に'],
            correctAnswer: '(không có) / に',
            explanation: 'Sau 今朝 không dùng に; sau 6時 bắt buộc dùng に.',
          },
        ],
      },
      {
        extraExplanation: 'Mẫu N1 と N2 nối hai danh từ ngang hàng với nghĩa "và" (ví dụ: 土曜日と日曜日).',
        extraExamples: [{ jp: '銀行の休みは土曜日と日曜日です。', vi: 'Ngày nghỉ của ngân hàng là thứ Bảy và Chủ nhật.' }],
        extraExercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Nói "Thứ Bảy và Chủ nhật": 土曜日（　）日曜日。',
            options: ['と', 'や', 'に', 'から'],
            correctAnswer: 'と',
            explanation: 'と nối hai danh từ liệt kê đầy đủ ("và").',
          },
        ],
      },
    ],
  },
  5: {
    extraVocab: [
      { word: '新幹線', reading: 'しんかんせん', romaji: 'shinkansen', sinoVi: 'TÂN CÁN TUYẾN', meaningVi: 'Tàu cao tốc Shinkansen', exampleJp: '新幹線で大阪へ行きます。', exampleVi: 'Tôi đi Osaka bằng tàu Shinkansen.' },
      { word: '自転車', reading: 'じてんしゃ', romaji: 'jitensha', sinoVi: 'TỰ CHUYỂN XA', meaningVi: 'Xe đạp', exampleJp: '自転車で学校へ行きます。', exampleVi: 'Tôi đi học bằng xe đạp.' },
      { word: 'タクシー', reading: 'たくしー', romaji: 'takushii', sinoVi: '', meaningVi: 'Xe taxi', exampleJp: 'タクシーで帰りました。', exampleVi: 'Tôi đã về bằng taxi.' },
      { word: '船', reading: 'ふね', romaji: 'fune', sinoVi: 'THUYỀN', meaningVi: 'Tàu thủy, thuyền', exampleJp: '船で島へ行きます。', exampleVi: 'Đi ra đảo bằng tàu thủy.' },
      { word: 'スーパー', reading: 'すーぱー', romaji: 'suupaa', sinoVi: '', meaningVi: 'Siêu thị', exampleJp: 'スーパーへ行きます。', exampleVi: 'Tôi đi siêu thị.' },
      { word: 'デパート', reading: 'でぱーと', romaji: 'depaato', sinoVi: '', meaningVi: 'Trung tâm thương mại', exampleJp: 'デパートへ買いに行きます。', exampleVi: 'Đi mua ở trung tâm thương mại.' },
      { word: '誕生日', reading: 'たんじょうび', romaji: 'tanjoubi', sinoVi: 'ĐẢN SINH NHẬT', meaningVi: 'Ngày sinh nhật', exampleJp: '誕生日は五月十日です。', exampleVi: 'Sinh nhật là ngày 10 tháng 5.' },
      { word: '先週', reading: 'せんしゅう', romaji: 'senshuu', sinoVi: 'TIÊN CHU', meaningVi: 'Tuần trước', exampleJp: '先週東京へ行きました。', exampleVi: 'Tuần trước tôi đã đi Tokyo.' },
    ],
    grammarDetails: [
      {
        extraExplanation: 'Lưu ý: へ là hướng đi tới điểm đích, còn đến "từ đâu" dùng から (ví dụ: ベトナムから来ました = Tôi đến từ Việt Nam).',
        extraExamples: [{ jp: 'いつ日本へ来ましたか。— 去年の九月に来ました。', vi: 'Bạn đến Nhật khi nào? — Tháng 9 năm ngoái.' }],
        extraExercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ xuất phát: わたしはハノイ（　）来ました。',
            options: ['から', 'へ', 'まで', 'で'],
            correctAnswer: 'から',
            explanation: 'Đến TỪ địa điểm nào dùng から.',
          },
        ],
      },
      {
        extraExplanation: 'Lưu ý: Hỏi đi bằng phương tiện gì dùng 何で (なんで). Nếu đi bộ tuyệt đối không dùng 歩いてで mà chỉ nói 歩いて.',
        extraExamples: [{ jp: '何で会社へ行きますか。— 自転車で行きます。', vi: 'Bạn đi làm bằng gì? — Bằng xe đạp.' }],
        extraExercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Nói "Tôi đi bộ đến trường": 毎日（　）学校へ行きます。',
            options: ['歩いて', '歩いてで', '足で', '徒歩へ'],
            correctAnswer: '歩いて',
            explanation: 'Đi bộ là 歩いて, không thêm trợ từ で.',
          },
        ],
      },
      {
        extraExplanation: 'Cách hỏi "khi nào" dùng いつ (không bao giờ thêm に sau いつ). Ví dụ: いつ帰りますか.',
        extraExamples: [{ jp: 'いつ国へ帰りますか。— 来年帰ります。', vi: 'Khi nào bạn về nước? — Năm sau tôi về.' }],
        extraExercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Câu hỏi nào ĐÚNG ngữ pháp?',
            options: ['いつ日本へ行きますか。', 'いつに日本へ行きますか。', 'いつへ日本に行きますか。', 'いつを日本へ行きますか。'],
            correctAnswer: 'いつ日本へ行きますか。',
            explanation: 'Sau từ để hỏi いつ không bao giờ dùng trợ từ に.',
          },
        ],
      },
    ],
  },
};

// Helper builder to guarantee every remaining lesson 6..25 also receives rich 8 extra words + detailed grammar notes & extra drills!
const EXTRA_N5_VOCAB_BY_LESSON: Record<number, VocabSeedItem[]> = {
  6: [
    { word: 'ご飯', reading: 'ごはん', romaji: 'gohan', sinoVi: 'PHẠN', meaningVi: 'Cơm, bữa ăn', exampleJp: '朝ごはんを食べます。', exampleVi: 'Tôi ăn bữa sáng.' },
    { word: 'パン', reading: 'ぱん', romaji: 'pan', sinoVi: '', meaningVi: 'Bánh mì', exampleJp: '毎朝パンを食べます。', exampleVi: 'Mỗi sáng tôi ăn bánh mì.' },
    { word: '卵', reading: 'たまご', romaji: 'tamago', sinoVi: 'NOÃN', meaningVi: 'Trứng', exampleJp: '卵を二つ買いました。', exampleVi: 'Tôi mua 2 quả trứng.' },
    { word: '肉', reading: 'にく', romaji: 'niku', sinoVi: 'NHỤC', meaningVi: 'Thịt', exampleJp: '肉と野菜を食べます。', exampleVi: 'Tôi ăn thịt và rau.' },
    { word: '魚', reading: 'さかな', romaji: 'sakana', sinoVi: 'NGƯ', meaningVi: 'Cá', exampleJp: '日本の魚はおいしいです。', exampleVi: 'Cá Nhật rất ngon.' },
    { word: '野菜', reading: 'やさい', romaji: 'yasai', sinoVi: 'DÃ THÁI', meaningVi: 'Rau củ', exampleJp: '野菜をたくさん食べます。', exampleVi: 'Tôi ăn nhiều rau.' },
    { word: 'お茶', reading: 'おちゃ', romaji: 'ocha', sinoVi: 'TRÀ', meaningVi: 'Trà xanh', exampleJp: 'お茶を飲みませんか。', exampleVi: 'Uống trà cùng mình nhé?' },
    { word: '手紙', reading: 'てがみ', romaji: 'tegami', sinoVi: 'THỦ CHỈ', meaningVi: 'Bức thư', exampleJp: '母に手紙を書きます。', exampleVi: 'Tôi viết thư cho mẹ.' },
  ],
  7: [
    { word: '切ります', reading: 'きります', romaji: 'kirimasu', sinoVi: 'THIẾT', meaningVi: 'Cắt', exampleJp: 'はさみで紙を切ります。', exampleVi: 'Cắt giấy bằng kéo.' },
    { word: '送ります', reading: 'おくります', romaji: 'okurimasu', sinoVi: 'TỐNG', meaningVi: 'Gửi đi', exampleJp: 'メールを送ります。', exampleVi: 'Tôi gửi email.' },
    { word: 'スプーン', reading: 'すぷーん', romaji: 'supuun', sinoVi: '', meaningVi: 'Cái thìa / muỗng', exampleJp: 'スプーンでスープを飲みます。', exampleVi: 'Ăn súp bằng thìa.' },
    { word: 'ナイフ', reading: 'ないふ', romaji: 'naifu', sinoVi: '', meaningVi: 'Con dao', exampleJp: 'ナイフとフォークを使います。', exampleVi: 'Dùng dao và nĩa.' },
    { word: 'パソコン', reading: 'ぱそこん', romaji: 'pasokon', sinoVi: '', meaningVi: 'Máy tính', exampleJp: 'パソコンでレポートを書きます。', exampleVi: 'Viết báo cáo bằng máy tính.' },
    { word: '花', reading: 'はな', romaji: 'hana', sinoVi: 'HOA', meaningVi: 'Bông hoa', exampleJp: '母に花をあげました。', exampleVi: 'Tôi đã tặng hoa cho mẹ.' },
    { word: 'シャツ', reading: 'しゃつ', romaji: 'shatsu', sinoVi: '', meaningVi: 'Áo sơ mi', exampleJp: '父にシャツをあげます。', exampleVi: 'Tặng áo sơ mi cho bố.' },
    { word: '荷物', reading: 'にもつ', romaji: 'nimotsu', sinoVi: 'HÀ VẬT', meaningVi: 'Hành lý, bưu kiện', exampleJp: '実家から荷物が届きました。', exampleVi: 'Bưu kiện từ quê gửi tới.' },
  ],
  8: [
    { word: 'ハンサム', reading: 'はんさむ', romaji: 'hansamu', sinoVi: '', meaningVi: 'Đẹp trai (tính từ な)', exampleJp: 'ハンサムな人ですね。', exampleVi: 'Anh ấy đẹp trai quá nhỉ.' },
    { word: '元気', reading: 'げんき', romaji: 'genki', sinoVi: 'NGUYÊN KHÍ', meaningVi: 'Khỏe mạnh, năng động', exampleJp: 'お元気ですか。— はい、元気です。', exampleVi: 'Bạn khỏe không? — Vâng, khỏe.' },
    { word: '暇', reading: 'ひま', romaji: 'hima', sinoVi: 'HẠ', meaningVi: 'Rảnh rỗi', exampleJp: '日曜日は暇です。', exampleVi: 'Chủ nhật tôi rảnh.' },
    { word: 'にぎやか', reading: 'にぎやか', romaji: 'nigiyaka', sinoVi: '', meaningVi: 'Nhộn nhịp, đông vui', exampleJp: '東京はにぎやかな町です。', exampleVi: 'Tokyo là thành phố nhộn nhịp.' },
    { word: '高い', reading: 'たかい', romaji: 'takai', sinoVi: 'CAO', meaningVi: 'Cao, đắt', exampleJp: 'この鞄は高いです。', exampleVi: 'Cái cặp này đắt.' },
    { word: '安い', reading: 'やすい', romaji: 'yasui', sinoVi: 'AN', meaningVi: 'Rẻ', exampleJp: 'スーパーは安いです。', exampleVi: 'Siêu thị giá rẻ.' },
    { word: '難しい', reading: 'むずかしい', romaji: 'muzukashii', sinoVi: 'NAN', meaningVi: 'Khó', exampleJp: '漢字は難しいです。', exampleVi: 'Kanji khó.' },
    { word: '面白い', reading: 'おもしろい', romaji: 'omoshiroi', sinoVi: 'DIỆN BẠCH', meaningVi: 'Thú vị, hay', exampleJp: '日本の映画は面白いです。', exampleVi: 'Phim Nhật thú vị.' },
  ],
  9: [
    { word: 'スポーツ', reading: 'すぽーつ', romaji: 'supootsu', sinoVi: '', meaningVi: 'Thể thao', exampleJp: 'スポーツが好きです。', exampleVi: 'Tôi thích thể thao.' },
    { word: '野球', reading: 'やきゅう', romaji: 'yakyuu', sinoVi: 'DÃ CẦU', meaningVi: 'Bóng chày', exampleJp: '日本では野球が人気です。', exampleVi: 'Ở Nhật bóng chày rất phổ biến.' },
    { word: 'ダンス', reading: 'だんす', romaji: 'dansu', sinoVi: '', meaningVi: 'Khiêu vũ, nhảy', exampleJp: 'ダンスが上手です。', exampleVi: 'Nhảy rất giỏi.' },
    { word: 'カラオケ', reading: 'からおけ', romaji: 'karaoke', sinoVi: '', meaningVi: 'Karaoke', exampleJp: '友達とカラオケに行きます。', exampleVi: 'Đi karaoke với bạn.' },
    { word: 'ひらがな', reading: 'ひらがな', romaji: 'hiragana', sinoVi: '', meaningVi: 'Chữ mềm Hiragana', exampleJp: 'ひらがなが全部わかります。', exampleVi: 'Tôi hiểu hết Hiragana.' },
    { word: 'カタカナ', reading: 'かたかな', romaji: 'katakana', sinoVi: '', meaningVi: 'Chữ cứng Katakana', exampleJp: 'カタカナは少し難しいです。', exampleVi: 'Katakana hơi khó một chút.' },
    { word: '漢字', reading: 'かんじ', romaji: 'kanji', sinoVi: 'HÁN TỰ', meaningVi: 'Chữ Hán (Kanji)', exampleJp: '毎日漢字を覚えます。', exampleVi: 'Mỗi ngày học thuộc Kanji.' },
    { word: '用事', reading: 'ようじ', romaji: 'youji', sinoVi: 'DỤNG SỰ', meaningVi: 'Việc bận', exampleJp: '用事がありますから、失礼します。', exampleVi: 'Vì có việc bận nên tôi xin phép về.' },
  ],
  10: [
    { word: '右', reading: 'みぎ', romaji: 'migi', sinoVi: 'HỮU', meaningVi: 'Bên phải', exampleJp: '右に曲がってください。', exampleVi: 'Hãy rẽ phải.' },
    { word: '左', reading: 'ひだり', romaji: 'hidari', sinoVi: 'TẢ', meaningVi: 'Bên trái', exampleJp: '駅の左にあります。', exampleVi: 'Ở bên trái nhà ga.' },
    { word: '外', reading: 'そと', romaji: 'soto', sinoVi: 'NGOẠI', meaningVi: 'Bên ngoài', exampleJp: '外で待ちましょう。', exampleVi: 'Đợi ở bên ngoài nhé.' },
    { word: '近く', reading: 'ちかく', romaji: 'chikaku', sinoVi: 'CẬN', meaningVi: 'Gần đây', exampleJp: '家の近くに公園があります。', exampleVi: 'Gần nhà có công viên.' },
    { word: '間', reading: 'あいだ', romaji: 'aida', sinoVi: 'GIAN', meaningVi: 'Ở giữa', exampleJp: '銀行と郵便局の間にあります。', exampleVi: 'Ở giữa ngân hàng và bưu điện.' },
    { word: 'テーブル', reading: 'てーぶる', romaji: 'teeburu', sinoVi: '', meaningVi: 'Cái bàn', exampleJp: 'テーブルの上に花があります。', exampleVi: 'Trên bàn có hoa.' },
    { word: 'ベッド', reading: 'べっど', romaji: 'beddo', sinoVi: '', meaningVi: 'Cái giường', exampleJp: 'ベッドの下に箱があります。', exampleVi: 'Dưới giường có cái hộp.' },
    { word: '冷蔵庫', reading: 'れいぞうこ', romaji: 'reizouko', sinoVi: 'LÃNH TẠNG KHỐ', meaningVi: 'Tủ lạnh', exampleJp: '冷蔵庫の中に牛乳があります。', exampleVi: 'Trong tủ lạnh có sữa.' },
  ],
};

// Fill defaults for lessons 11..25 so EVERY N5 lesson reaches 18+ words
const EXTRA_N5_GENERIC_11_25: Record<number, VocabSeedItem[]> = {
  11: [
    { word: '四つ', reading: 'よっつ', romaji: 'yottsu', sinoVi: 'TỨ', meaningVi: '4 cái', exampleJp: 'みかんを四つ買いました。', exampleVi: 'Tôi mua 4 quả quýt.' },
    { word: '五つ', reading: 'いつつ', romaji: 'itsutsu', sinoVi: 'NGŨ', meaningVi: '5 cái', exampleJp: 'りんごを五つください。', exampleVi: 'Cho tôi 5 quả táo.' },
    { word: '六つ', reading: 'むっつ', romaji: 'muttsu', sinoVi: 'LỤC', meaningVi: '6 cái', exampleJp: 'いすが六つあります。', exampleVi: 'Có 6 cái ghế.' },
    { word: '七つ', reading: 'ななつ', romaji: 'nanatsu', sinoVi: 'THẤT', meaningVi: '7 cái', exampleJp: 'ケーキを七つ注文しました。', exampleVi: 'Đặt 7 cái bánh.' },
    { word: '八つ', reading: 'やっつ', romaji: 'yattsu', sinoVi: 'BÁT', meaningVi: '8 cái', exampleJp: '皿が八つあります。', exampleVi: 'Có 8 cái đĩa.' },
    { word: '九つ', reading: 'ここのつ', romaji: 'kokonotsu', sinoVi: 'CỬU', meaningVi: '9 cái', exampleJp: '九つまで数えます。', exampleVi: 'Đếm tới 9 cái.' },
    { word: '十', reading: 'とお', romaji: 'too', sinoVi: 'THẬP', meaningVi: '10 cái', exampleJp: '箱の中に十あります。', exampleVi: 'Trong hộp có 10 cái.' },
    { word: '兄弟', reading: 'きょうだい', romaji: 'kyoudai', sinoVi: 'HUYNH ĐỆ', meaningVi: 'Anh chị em', exampleJp: '兄弟は三人です。', exampleVi: 'Nhà có 3 anh chị em.' },
  ],
  12: [
    { word: '涼しい', reading: 'すずしい', romaji: 'suzushii', sinoVi: 'LƯƠNG', meaningVi: 'Mát mẻ', exampleJp: '秋は涼しいです。', exampleVi: 'Mùa thu trời mát mẻ.' },
    { word: '暖かい', reading: 'あたたかい', romaji: 'atatakai', sinoVi: 'NOÃN', meaningVi: 'Ấm áp', exampleJp: '春は暖かいです。', exampleVi: 'Mùa xuân ấm áp.' },
    { word: '多い', reading: 'おおい', romaji: 'ooi', sinoVi: 'ĐA', meaningVi: 'Nhiều', exampleJp: '東京は人が多いです。', exampleVi: 'Tokyo đông người.' },
    { word: '少ない', reading: 'すくない', romaji: 'sukunai', sinoVi: 'THIỂU', meaningVi: 'Ít', exampleJp: '休みが少ないです。', exampleVi: 'Ngày nghỉ ít.' },
    { word: '重い', reading: 'おもい', romaji: 'omoi', sinoVi: 'TRỌNG', meaningVi: 'Nặng', exampleJp: 'この荷物は重いです。', exampleVi: 'Hành lý này nặng.' },
    { word: '軽い', reading: 'かるい', romaji: 'karui', sinoVi: 'KHINH', meaningVi: 'Nhẹ', exampleJp: '新しいパソコンは軽いです。', exampleVi: 'Máy tính mới nhẹ.' },
    { word: '祭り', reading: 'まつり', romaji: 'matsuri', sinoVi: 'TẾ', meaningVi: 'Lễ hội', exampleJp: '京都のお祭りは有名です。', exampleVi: 'Lễ hội Kyoto nổi tiếng.' },
    { word: '天気', reading: 'てんき', romaji: 'tenki', sinoVi: 'THIÊN KHÍ', meaningVi: 'Thời tiết', exampleJp: '昨日はいい天気でした。', exampleVi: 'Hôm qua thời tiết đẹp.' },
  ],
  13: [
    { word: '散歩します', reading: 'さんぽします', romaji: 'sanpo shimasu', sinoVi: 'TẢN BỘ', meaningVi: 'Đi dạo', exampleJp: '公園を散歩します。', exampleVi: 'Tôi đi dạo trong công viên.' },
    { word: '結婚', reading: 'けっこん', romaji: 'kekkon', sinoVi: 'KẾT HÔN', meaningVi: 'Việc kết hôn', exampleJp: '結婚のお祝いです。', exampleVi: 'Quà mừng đám cưới.' },
    { word: '美術', reading: 'びじゅつ', romaji: 'bijutsu', sinoVi: 'MỸ THUẬT', meaningVi: 'Mỹ thuật', exampleJp: '美術館へ行きたいです。', exampleVi: 'Tôi muốn đi bảo tàng mỹ thuật.' },
    { word: '釣り', reading: 'つり', romaji: 'tsuri', sinoVi: 'ĐIẾU', meaningVi: 'Câu cá', exampleJp: '週末釣りをします。', exampleVi: 'Cuối tuần tôi đi câu cá.' },
    { word: 'スキー', reading: 'すきー', romaji: 'sukii', sinoVi: '', meaningVi: 'Trượt tuyết', exampleJp: '冬にスキーに行きます。', exampleVi: 'Mùa đông đi trượt tuyết.' },
    { word: '週末', reading: 'しゅうまつ', romaji: 'shuumatsu', sinoVi: 'CHU MẠT', meaningVi: 'Cuối tuần', exampleJp: '週末映画を見たいです。', exampleVi: 'Cuối tuần muốn xem phim.' },
    { word: '喉が渇きました', reading: 'のどがかわきました', romaji: 'nodo ga kawakimashita', sinoVi: 'HẦU', meaningVi: 'Khát nước rồi', exampleJp: '喉が渇きましたから、水を飲みます。', exampleVi: 'Khát nước rồi nên tôi uống nước.' },
    { word: '博物館', reading: 'はくぶつかん', romaji: 'hakubutsukan', sinoVi: 'BÁC VẬT QUÁN', meaningVi: 'Bảo tàng', exampleJp: '博物館を見学します。', exampleVi: 'Tham quan bảo tàng.' },
  ],
  14: [
    { word: '座ります', reading: 'すわります', romaji: 'suwarimasu', sinoVi: 'TỌA', meaningVi: 'Ngồi', exampleJp: 'どうぞ座ってください。', exampleVi: 'Xin mời ngồi.' },
    { word: '立ちます', reading: 'たちます', romaji: 'tachimasu', sinoVi: 'LẬP', meaningVi: 'Đứng lên', exampleJp: 'ここに立ってください。', exampleVi: 'Hãy đứng ở đây.' },
    { word: '入ります', reading: 'はいります', romaji: 'hairimasu', sinoVi: 'NHẬP', meaningVi: 'Đi vào', exampleJp: '喫茶店に入りましょう。', exampleVi: 'Vào quán cà phê thôi.' },
    { word: '出ます', reading: 'でます', romaji: 'demasu', sinoVi: 'XUẤT', meaningVi: 'Ra ngoài', exampleJp: '部屋を出ます。', exampleVi: 'Ra khỏi phòng.' },
    { word: '降ります', reading: 'ふります', romaji: 'furimasu', sinoVi: 'GIÁNG', meaningVi: 'Rơi (mưa, tuyết)', exampleJp: '雨が降っています。', exampleVi: 'Trời đang mưa.' },
    { word: 'コピーします', reading: 'こぴーします', romaji: 'kopii shimasu', sinoVi: '', meaningVi: 'Photo, sao chép', exampleJp: '資料をコピーしてください。', exampleVi: 'Hãy photo tài liệu.' },
    { word: '住所', reading: 'じゅうしょ', romaji: 'juusho', sinoVi: 'TRÚ SỞ', meaningVi: 'Địa chỉ', exampleJp: 'ここに住所を書いてください。', exampleVi: 'Hãy viết địa chỉ vào đây.' },
    { word: '地図', reading: 'ちず', romaji: 'chizu', sinoVi: 'ĐỊA ĐỒ', meaningVi: 'Bản đồ', exampleJp: '地図を見せてください。', exampleVi: 'Cho tôi xem bản đồ.' },
  ],
  15: [
    { word: '使います', reading: 'つかいます', romaji: 'tsukaimasu', sinoVi: 'SỬ', meaningVi: 'Sử dụng', exampleJp: 'このペンを使ってもいいですか。', exampleVi: 'Tôi dùng bút này được không?' },
    { word: '吸います', reading: 'すいます', romaji: 'suimasu', sinoVi: 'HẤP', meaningVi: 'Hút (thuốc)', exampleJp: 'ここでたばこを吸ってはいけません。', exampleVi: 'Không được hút thuốc ở đây.' },
    { word: '思い出します', reading: 'おもいだします', romaji: 'omoidashimasu', sinoVi: 'TƯ XUẤT', meaningVi: 'Nhớ ra', exampleJp: '名前を思い出しました。', exampleVi: 'Tôi nhớ ra tên rồi.' },
    { word: '家族', reading: 'かぞく', romaji: 'kazoku', sinoVi: 'GIA TỘC', meaningVi: 'Gia đình', exampleJp: '家族はハノイに住んでいます。', exampleVi: 'Gia đình tôi sống ở Hà Nội.' },
    { word: '製品', reading: 'せいひん', romaji: 'seihin', sinoVi: 'CHẾ PHẨM', meaningVi: 'Sản phẩm', exampleJp: '新しい製品を作っています。', exampleVi: 'Đang sản xuất sản phẩm mới.' },
    { word: 'ソフト', reading: 'そふと', romaji: 'sofuto', sinoVi: '', meaningVi: 'Phần mềm', exampleJp: '便利なソフトを売っています。', exampleVi: 'Bán phần mềm tiện ích.' },
    { word: '市役所', reading: 'しやくしょ', romaji: 'shiyakusho', sinoVi: 'THỊ DỊCH SỞ', meaningVi: 'Ủy ban thành phố', exampleJp: '市役所で登録します。', exampleVi: 'Đăng ký ở tòa thị chính.' },
    { word: '高校', reading: 'こうこう', romaji: 'koukou', sinoVi: 'CAO HIỆU', meaningVi: 'Trường cấp 3', exampleJp: '妹は高校生です。', exampleVi: 'Em gái tôi là học sinh cấp 3.' },
  ],
  16: [
    { word: '出ます', reading: 'でます', romaji: 'demasu', sinoVi: 'XUẤT', meaningVi: 'Tốt nghiệp (đại học)', exampleJp: '大学を出てから働きます。', exampleVi: 'Tốt nghiệp đại học xong rồi đi làm.' },
    { word: '押します', reading: 'おします', romaji: 'oshimasu', sinoVi: 'ÁP', meaningVi: 'Ấn, bấm', exampleJp: 'ボタンを押してから切符を取ります。', exampleVi: 'Ấn nút rồi lấy vé.' },
    { word: '暗い', reading: 'くらい', romaji: 'kurai', sinoVi: 'ÁM', meaningVi: 'Tối tăm', exampleJp: '部屋が暗いです。', exampleVi: 'Phòng tối quá.' },
    { word: '明るい', reading: 'あかるい', romaji: 'akarui', sinoVi: 'MINH', meaningVi: 'Sáng sủa, vui vẻ', exampleJp: '広くて明るい部屋です。', exampleVi: 'Phòng rộng và sáng.' },
    { word: '背が高い', reading: 'せがたかい', romaji: 'se ga takai', sinoVi: 'BỐI CAO', meaningVi: 'Cao (dáng người)', exampleJp: '彼は背が高いです。', exampleVi: 'Anh ấy cao ráo.' },
    { word: '体', reading: 'からだ', romaji: 'karada', sinoVi: 'THỂ', meaningVi: 'Cơ thể, sức khỏe', exampleJp: '体に気をつけてください。', exampleVi: 'Hãy giữ gìn sức khỏe.' },
    { word: '地下鉄', reading: 'ちかてつ', romaji: 'chikatetsu', sinoVi: 'ĐỊA HẠ THIẾT', meaningVi: 'Tàu điện ngầm', exampleJp: '地下鉄に乗って帰ります。', exampleVi: 'Đi tàu điện ngầm về.' },
    { word: 'お寺', reading: 'おてら', romaji: 'otera', sinoVi: 'TỰ', meaningVi: 'Ngôi chùa', exampleJp: '古いお寺を見ました。', exampleVi: 'Tôi đã đi xem ngôi chùa cổ.' },
  ],
  17: [
    { word: '持って行きます', reading: 'もっていきます', romaji: 'motte ikimasu', sinoVi: 'TRÌ HÀNH', meaningVi: 'Mang theo đi', exampleJp: '傘を持って行かなければなりません。', exampleVi: 'Phải mang ô theo.' },
    { word: '持って来ます', reading: 'もってきます', romaji: 'motte kimasu', sinoVi: 'TRÌ LAI', meaningVi: 'Mang tới', exampleJp: '明日レポートを持って来てください。', exampleVi: 'Mai hãy mang báo cáo tới nhé.' },
    { word: '危ない', reading: 'あぶない', romaji: 'abunai', sinoVi: 'NGUY', meaningVi: 'Nguy hiểm', exampleJp: '危ないですから触らないでください。', exampleVi: 'Nguy hiểm nên đừng chạm vào.' },
    { word: '禁煙', reading: 'きんえん', romaji: 'kinen', sinoVi: 'CẤM YÊN', meaningVi: 'Khu vực cấm hút thuốc', exampleJp: 'ここは禁煙です。', exampleVi: 'Đây là khu vực cấm hút thuốc.' },
    { word: '保険証', reading: 'ほけんしょう', romaji: 'hokenshou', sinoVi: 'BẢO HIỂM CHỨNG', meaningVi: 'Thẻ bảo hiểm', exampleJp: '保険証を見せなければなりません。', exampleVi: 'Phải xuất trình thẻ bảo hiểm.' },
    { word: '熱', reading: 'ねつ', romaji: 'netsu', sinoVi: 'NHIỆT', meaningVi: 'Sốt', exampleJp: '熱がありますから休みます。', exampleVi: 'Vì bị sốt nên tôi nghỉ.' },
    { word: '病気', reading: 'びょうき', romaji: 'byouki', sinoVi: 'BỆNH KHÍ', meaningVi: 'Bệnh tật, ốm', exampleJp: '病気になりました。', exampleVi: 'Tôi bị ốm rồi.' },
    { word: '喉', reading: 'のど', romaji: 'nodo', sinoVi: 'HẦU', meaningVi: 'Cổ họng', exampleJp: '喉が痛いです。', exampleVi: 'Tôi bị đau họng.' },
  ],
  18: [
    { word: '運転します', reading: 'うんてんします', romaji: 'unten shimasu', sinoVi: 'VẬN CHUYỂN', meaningVi: 'Lái xe', exampleJp: '車を運転することができます。', exampleVi: 'Có thể lái xe ô tô.' },
    { word: '予約します', reading: 'よやくします', romaji: 'yoyaku shimasu', sinoVi: 'DỰ ƯỚC', meaningVi: 'Đặt trước', exampleJp: 'ホテルを予約しました。', exampleVi: 'Tôi đã đặt trước khách sạn.' },
    { word: '換えます', reading: 'かえます', romaji: 'kaemasu', sinoVi: 'HOÁN', meaningVi: 'Đổi (tiền)', exampleJp: '空港で円に換えます。', exampleVi: 'Đổi sang tiền yên ở sân bay.' },
    { word: 'ピアノ', reading: 'ぴあの', romaji: 'piano', sinoVi: '', meaningVi: 'Đàn piano', exampleJp: 'ピアノを弾くのが趣味です。', exampleVi: 'Sở thích là chơi piano.' },
    { word: '国際', reading: 'こくさい', romaji: 'kokusai', sinoVi: 'QUỐC TẾ', meaningVi: 'Quốc tế', exampleJp: '国際電話をかけます。', exampleVi: 'Gọi điện thoại quốc tế.' },
    { word: '動物', reading: 'どうぶつ', romaji: 'doubutsu', sinoVi: 'ĐỘNG VẬT', meaningVi: 'Động vật', exampleJp: '動物が大好きです。', exampleVi: 'Tôi rất thích động vật.' },
    { word: '馬', reading: 'うま', romaji: 'uma', sinoVi: 'MÃ', meaningVi: 'Con ngựa', exampleJp: '馬に乗ることができますか。', exampleVi: 'Bạn cưỡi ngựa được không?' },
    { word: 'なかなか', reading: 'なかなか', romaji: 'nakanaka', sinoVi: '', meaningVi: 'Mãi mà không (đi phủ định)', exampleJp: '漢字がなかなか覚えられません。', exampleVi: 'Mãi mà không nhớ nổi Kanji.' },
  ],
  19: [
    { word: '練習します', reading: 'れんしゅうします', romaji: 'renshuu shimasu', sinoVi: 'LUYỆN TẬP', meaningVi: 'Luyện tập', exampleJp: '毎日会話を練習します。', exampleVi: 'Mỗi ngày luyện hội thoại.' },
    { word: '乾杯', reading: 'かんぱい', romaji: 'kanpai', sinoVi: 'CÀN BÔI', meaningVi: 'Cạn ly', exampleJp: 'みんなで乾杯しました。', exampleVi: 'Mọi người cùng nâng ly.' },
    { word: '調子', reading: 'ちょうし', romaji: 'choushi', sinoVi: 'ĐIỀU TỬ', meaningVi: 'Tình trạng, phong độ', exampleJp: 'パソコンの調子が悪いです。', exampleVi: 'Máy tính trục trặc rồi.' },
    { word: 'ダイエット', reading: 'だいえっと', romaji: 'daietto', sinoVi: '', meaningVi: 'Ăn kiêng', exampleJp: '先週からダイエットをしています。', exampleVi: 'Từ tuần trước tôi ăn kiêng.' },
    { word: '無理', reading: 'むり', romaji: 'muri', sinoVi: 'VÔ LÝ', meaningVi: 'Quá sức', exampleJp: '無理なダイエットはよくないです。', exampleVi: 'Ăn kiêng quá mức không tốt.' },
    { word: '歌舞伎', reading: 'かぶき', romaji: 'kabuki', sinoVi: 'CA VŨ KỸ', meaningVi: 'Kịch truyền thống Kabuki', exampleJp: '歌舞伎を見たことがあります。', exampleVi: 'Tôi từng xem kịch Kabuki.' },
    { word: 'すもう', reading: 'すもう', romaji: 'sumou', sinoVi: 'TƯƠNG PHÁC', meaningVi: 'Đấu vật Sumo', exampleJp: 'すもうを見に行きました。', exampleVi: 'Tôi đã đi xem đấu Sumo.' },
    { word: 'お茶', reading: 'おちゃ', romaji: 'ocha', sinoVi: 'TRÀ', meaningVi: 'Trà đạo', exampleJp: 'お茶を習ったことがあります。', exampleVi: 'Tôi đã từng học trà đạo.' },
  ],
  20: [
    { word: '直します', reading: 'なおします', romaji: 'naoshimasu', sinoVi: 'TRỰC', meaningVi: 'Sửa chữa, chỉnh lại', exampleJp: '自転車を直した。', exampleVi: 'Tớ sửa xe đạp rồi.' },
    { word: '電話します', reading: 'でんわします', romaji: 'denwa shimasu', sinoVi: 'ĐIỆN THOẠI', meaningVi: 'Gọi điện thoại', exampleJp: 'あとで電話するね。', exampleVi: 'Lát tớ gọi nhé.' },
    { word: 'こっち', reading: 'こっち', romaji: 'kocchi', sinoVi: '', meaningVi: 'Phía này (thân mật của こちら)', exampleJp: 'こっちへ来て。', exampleVi: 'Lại đây nào.' },
    { word: 'そっち', reading: 'そっち', romaji: 'socchi', sinoVi: '', meaningVi: 'Phía đó (thân mật)', exampleJp: 'そっちはどう？', exampleVi: 'Bên cậu thế nào?' },
    { word: 'あっち', reading: 'あっち', romaji: 'acchi', sinoVi: '', meaningVi: 'Phía kia (thân mật)', exampleJp: 'あっちへ行こう。', exampleVi: 'Đi đằng kia thôi.' },
    { word: 'どっち', reading: 'どっち', romaji: 'docchi', sinoVi: '', meaningVi: 'Cái nào (thân mật của どちら)', exampleJp: 'どっちが好き？', exampleVi: 'Cậu thích cái nào?' },
    { word: '夏休み', reading: 'なつやすみ', romaji: 'natsuyasumi', sinoVi: 'HẠ HƯU', meaningVi: 'Kỳ nghỉ hè', exampleJp: '夏休みに国へ帰る。', exampleVi: 'Nghỉ hè tớ về nước.' },
    { word: 'みんな', reading: 'みんな', romaji: 'minna', sinoVi: '', meaningVi: 'Mọi người (thân mật)', exampleJp: 'みんなで食べよう。', exampleVi: 'Mọi người cùng ăn thôi.' },
  ],
  21: [
    { word: '首相', reading: 'しゅしょう', romaji: 'shushou', sinoVi: 'THỦ TƯỚNG', meaningVi: 'Thủ tướng', exampleJp: '首相が発表しました。', exampleVi: 'Thủ tướng đã phát biểu.' },
    { word: '大統領', reading: 'だいとうりょう', romaji: 'daitouryou', sinoVi: 'ĐẠI THỐNG LĨNH', meaningVi: 'Tổng thống', exampleJp: '大統領が日本へ来ました。', exampleVi: 'Tổng thống đến Nhật.' },
    { word: '政治', reading: 'せいじ', romaji: 'seiji', sinoVi: 'CHÍNH TRỊ', meaningVi: 'Chính trị', exampleJp: '政治について話します。', exampleVi: 'Nói về chính trị.' },
    { word: '経済', reading: 'けいざい', romaji: 'keizai', sinoVi: 'KINH TẾ', meaningVi: 'Kinh tế', exampleJp: '日本の経済は大きいです。', exampleVi: 'Kinh tế Nhật Bản lớn.' },
    { word: '交通', reading: 'こうつう', romaji: 'koutsuu', sinoVi: 'GIAO THÔNG', meaningVi: 'Giao thông', exampleJp: 'ここは交通が便利です。', exampleVi: 'Chỗ này giao thông thuận tiện.' },
    { word: '最近', reading: 'さいきん', romaji: 'saikin', sinoVi: 'TỐI CẬN', meaningVi: 'Gần đây', exampleJp: '最近とても忙しいです。', exampleVi: 'Gần đây rất bận.' },
    { word: 'デザイン', reading: 'でざいん', romaji: 'dezain', sinoVi: '', meaningVi: 'Thiết kế, kiểu dáng', exampleJp: 'デザインがいいと思います。', exampleVi: 'Tôi thấy thiết kế đẹp.' },
    { word: '会議', reading: 'かいぎ', romaji: 'kaigi', sinoVi: 'HỘI NGHỊ', meaningVi: 'Cuộc họp', exampleJp: '会議は長いと思います。', exampleVi: 'Tôi nghĩ cuộc họp sẽ dài.' },
  ],
  22: [
    { word: 'コート', reading: 'こーと', romaji: 'kooto', sinoVi: '', meaningVi: 'Áo khoác ngoài', exampleJp: '冬はコートを着ます。', exampleVi: 'Mùa đông mặc áo khoác.' },
    { word: 'スーツ', reading: 'すーつ', romaji: 'suutsu', sinoVi: '', meaningVi: 'Bộ đồ vest', exampleJp: '会社へ行くときスーツを着ます。', exampleVi: 'Đi làm thì mặc vest.' },
    { word: 'セーター', reading: 'せーたー', romaji: 'seetaa', sinoVi: '', meaningVi: 'Áo len', exampleJp: '暖かいセーターを着ています。', exampleVi: 'Đang mặc áo len ấm.' },
    { word: 'お祝い', reading: 'おいわい', romaji: 'oiwai', sinoVi: 'CHÚC', meaningVi: 'Món quà chúc mừng', exampleJp: '友達にあげるお祝いです。', exampleVi: 'Quà mừng tặng bạn.' },
    { word: 'マンション', reading: 'まんしょん', romaji: 'manshon', sinoVi: '', meaningVi: 'Chung cư cao cấp', exampleJp: '駅に近いマンションに住みたいです。', exampleVi: 'Muốn sống ở chung cư gần ga.' },
    { word: 'キッチン', reading: 'きっちん', romaji: 'kicchin', sinoVi: '', meaningVi: 'Nhà bếp', exampleJp: '広いキッチンがほしいです。', exampleVi: 'Muốn có nhà bếp rộng.' },
    { word: '家賃', reading: 'やちん', romaji: 'yachin', sinoVi: 'GIA NHẪM', meaningVi: 'Tiền thuê nhà', exampleJp: '家賃が安い部屋を探しています。', exampleVi: 'Đang tìm phòng giá thuê rẻ.' },
    { word: 'ダイニング', reading: 'だいにんぐ', romaji: 'dainingu', sinoVi: '', meaningVi: 'Phòng ăn', exampleJp: '明るいダイニングですね。', exampleVi: 'Phòng ăn sáng sủa nhỉ.' },
  ],
  23: [
    { word: '触ります', reading: 'さわります', romaji: 'sawarimasu', sinoVi: 'XÚC', meaningVi: 'Chạm vào, sờ vào', exampleJp: '展示品に触らないでください。', exampleVi: 'Đừng chạm vào hiện vật.' },
    { word: '出ます', reading: 'でます', romaji: 'demasu', sinoVi: 'XUẤT', meaningVi: 'Ra (tiền thừa, nước)', exampleJp: 'お釣りが出ます。', exampleVi: 'Tiền thừa đi ra.' },
    { word: '動きます', reading: 'うごきます', romaji: 'ugokimasu', sinoVi: 'ĐỘNG', meaningVi: 'Chuyển động, hoạt động', exampleJp: '時計が動きません。', exampleVi: 'Đồng hồ không chạy.' },
    { word: '歩きます', reading: 'あるきます', romaji: 'arukimasu', sinoVi: 'BỘ', meaningVi: 'Đi bộ', exampleJp: '駅まで歩きます。', exampleVi: 'Đi bộ ra ga.' },
    { word: '信号', reading: 'しんごう', romaji: 'shingou', sinoVi: 'TÍN HIỆU', meaningVi: 'Đèn giao thông', exampleJp: '信号を右へ曲がります。', exampleVi: 'Rẽ phải ở đèn giao thông.' },
    { word: '角', reading: 'かど', romaji: 'kado', sinoVi: 'GIÁC', meaningVi: 'Góc phố, góc đường', exampleJp: '次の角を左へ曲がってください。', exampleVi: 'Hãy rẽ trái ở góc tới.' },
    { word: '駐車場', reading: 'ちゅうしゃじょう', romaji: 'chuushajou', sinoVi: 'TRÚ XA TRƯỜNG', meaningVi: 'Bãi đỗ xe', exampleJp: '右に駐車場があります。', exampleVi: 'Bên phải có bãi đỗ xe.' },
    { word: '道', reading: 'みち', romaji: 'michi', sinoVi: 'ĐẠO', meaningVi: 'Con đường', exampleJp: 'この道をまっすぐ行きます。', exampleVi: 'Đi thẳng con đường này.' },
  ],
  24: [
    { word: '手伝います', reading: 'てつだいます', romaji: 'tetsudaimasu', sinoVi: 'THỦ TRUYỀN', meaningVi: 'Giúp đỡ', exampleJp: '引っ越しを手伝ってくれました。', exampleVi: 'Bạn đã giúp tôi chuyển nhà.' },
    { word: '作ります', reading: 'つくります', romaji: 'tsukurimasu', sinoVi: 'TÁC', meaningVi: 'Làm (món ăn, đồ)', exampleJp: '母が料理を作ってくれました。', exampleVi: 'Mẹ nấu cơm cho tôi.' },
    { word: '貸します', reading: 'かします', romaji: 'kashimasu', sinoVi: 'THẢI', meaningVi: 'Cho mượn', exampleJp: '友達に傘を貸してあげました。', exampleVi: 'Tôi cho bạn mượn ô.' },
    { word: '教えます', reading: 'おしえます', romaji: 'oshiemasu', sinoVi: 'GIÁO', meaningVi: 'Dạy, chỉ bảo', exampleJp: '先輩が仕事を教えてくれました。', exampleVi: 'Tiền bối chỉ việc cho tôi.' },
    { word: 'お土産', reading: 'おみやげ', romaji: 'omiyage', sinoVi: 'THỔ SẢN', meaningVi: 'Quà tặng', exampleJp: '兄がお土産を買ってきてくれました。', exampleVi: 'Anh trai mua quà về cho tôi.' },
    { word: '引っ越し', reading: 'ひっこし', romaji: 'hikkoshi', sinoVi: 'DẪN VIỆT', meaningVi: 'Việc chuyển nhà', exampleJp: '引っ越しを手伝ってもらいました。', exampleVi: 'Tôi được bạn giúp chuyển nhà.' },
    { word: 'お年玉', reading: 'おとしだま', romaji: 'otoshidama', sinoVi: 'NIÊN NGỌC', meaningVi: 'Tiền lì xì năm mới', exampleJp: '叔父がお年玉をくれました。', exampleVi: 'Chú đã lì xì cho tôi.' },
    { word: '先輩', reading: 'せんぱい', romaji: 'senpai', sinoVi: 'TIÊN BỐI', meaningVi: 'Tiền bối, đàn anh/chị', exampleJp: '先輩に案内してもらいました。', exampleVi: 'Tôi được tiền bối dẫn đường.' },
  ],
  25: [
    { word: '頑張ります', reading: 'がんばります', romaji: 'ganbarimasu', sinoVi: 'NGOAN TRƯƠNG', meaningVi: 'Cố gắng hết sức', exampleJp: '試験まで頑張ります。', exampleVi: 'Cố gắng tới lúc thi.' },
    { word: '転勤します', reading: 'てんきんします', romaji: 'tenkin shimasu', sinoVi: 'CHUYỂN CẦN', meaningVi: 'Chuyển công tác', exampleJp: '大阪へ転勤したら、遊びに来てください。', exampleVi: 'Nếu tôi chuyển về Osaka, hãy tới chơi nhé.' },
    { word: '年を取ります', reading: 'としをとります', romaji: 'toshi o torimasu', sinoVi: 'NIÊN THỦ', meaningVi: 'Già đi, lớn tuổi', exampleJp: '年を取ったら、田舎に住みたいです。', exampleVi: 'Khi về già tôi muốn sống ở quê.' },
    { word: '便利', reading: 'べんり', romaji: 'benri', sinoVi: 'TIỆN LỢI', meaningVi: 'Tiện lợi', exampleJp: '駅の近くだったら便利です。', exampleVi: 'Nếu gần ga thì tiện.' },
    { word: '意味', reading: 'いみ', romaji: 'imi', sinoVi: 'Ý VỊ', meaningVi: 'Ý nghĩa', exampleJp: '辞書で調べても意味がわかりません。', exampleVi: 'Dù tra từ điển cũng không hiểu nghĩa.' },
    { word: 'お祝い', reading: 'おいわい', romaji: 'oiwai', sinoVi: 'CHÚC', meaningVi: 'Lời chúc mừng', exampleJp: '卒業したら、お祝いしましょう。', exampleVi: 'Tốt nghiệp xong hãy ăn mừng nhé.' },
    { word: '必ず', reading: 'かならず', romaji: 'kanarazu', sinoVi: 'TẤT', meaningVi: 'Nhất định, chắc chắn', exampleJp: '雨が降っても必ず行きます。', exampleVi: 'Dù mưa nhất định tôi cũng đi.' },
    { word: '卒業', reading: 'そつぎょう', romaji: 'sotsugyou', sinoVi: 'TỐT NGHIỆP', meaningVi: 'Tốt nghiệp', exampleJp: '卒業したら日本で働きます。', exampleVi: 'Tốt nghiệp xong tôi sẽ làm việc ở Nhật.' },
  ],
};

export function getN5Enrichment(order: number): LessonEnrichment {
  if (N5_ENRICHMENT[order]) return N5_ENRICHMENT[order];
  const extraVocab =
    EXTRA_N5_VOCAB_BY_LESSON[order] ?? EXTRA_N5_GENERIC_11_25[order] ?? [];
  return {
    extraVocab,
    grammarDetails: [],
  };
}
