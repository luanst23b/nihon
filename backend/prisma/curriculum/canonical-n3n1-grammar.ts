import { ExerciseType } from '@prisma/client';
import type { LessonGrammarTransform } from './canonical-n5-grammar';

function ch(
  prompt: string,
  options: string[],
  correctAnswer: string,
  explanation: string,
  hint?: string,
) {
  return {
    type: ExerciseType.CHOICE,
    prompt,
    hint,
    options,
    correctAnswer,
    explanation,
  };
}

function fb(
  prompt: string,
  correctAnswer: string,
  explanation: string,
  hint?: string,
) {
  return {
    type: ExerciseType.FILL_BLANK,
    prompt,
    hint,
    options: [],
    correctAnswer,
    explanation,
  };
}

/**
 * Chuẩn hóa 6 điểm ngữ pháp Dễ → Khó cho toàn bộ 30 bài N3–N1 (Bài 51–80).
 * Bao gồm tách các mẫu ghép đôi ở Bài 55, 58, 61, 65, 71 và bổ sung mẫu thứ 6
 * bám sát chủ đề & chuẩn thi JLPT từng cấp.
 */
export const CANONICAL_N3N1_GRAMMAR_TRANSFORMS: Record<number, LessonGrammarTransform> = {
  // ======================= JLPT N3 (B51–B60) =======================
  51: {
    add: [
      {
        pattern: '〜ことにしている',
        meaningVi: 'Tự đặt ra quy tắc / duy trì thói quen làm gì',
        structure: '[Vる / Vない] + ことにしている',
        explanation:
          'Khác với 〜ことにする (quyết định ngay tại một thời điểm), 〜ことにしている diễn tả một nguyên tắc sống hoặc thói quen do chính bản thân người nói tự đặt ra và duy trì đều đặn trong cuộc sống hằng ngày.',
        examples: [
          {
            jp: '健康のために、毎朝３０分ジョギングすることにしている。',
            reading: 'けんこうのために、まいあさ３０ぷんジョギングすることにしている。',
            vi: 'Vì sức khỏe, tôi đặt quy tắc sáng nào cũng chạy bộ 30 phút.',
          },
          {
            jp: '寝る前の１時間はスマートフォンを見ないことにしている。',
            reading: 'ねるまえの１じかんはスマートフォンをみないことにしている。',
            vi: 'Tôi giữ nguyên tắc không xem điện thoại 1 tiếng trước khi đi ngủ.',
          },
          {
            jp: '大切な予定は必ず手帳にメモすることにしています。',
            reading: 'たいせつなよていはかならずてちょうにメモすることにしています。',
            vi: 'Tôi luôn có thói quen ghi chú những lịch trình quan trọng vào sổ tay.',
          },
        ],
        exercises: [
          ch(
            'Tôi luôn đặt nguyên tắc mỗi ngày học ít nhất 10 từ vựng mới: 毎日新しい言葉を１０個覚える（　　）。',
            ['ことにしている', 'ことになっている', 'ように見える', 'つもりはない'],
            'ことにしている',
            'Thói quen/nguyên tắc tự bản thân đặt ra và duy trì dùng 〜ことにしている.',
          ),
          ch(
            'Phân biệt sắc thái: 「来月から残業をしない＿＿。」 (Quyết định mới cho tháng sau) vs 「普段から残業をしない＿＿。」 (Thói quen duy trì).',
            ['ことにした / ことにしている', 'ことになった / ことにした', 'ようにする / つもりだ', 'ことにしている / ことになる'],
            'ことにした / ことにしている',
            'Quyết định mới tại 1 thời điểm dùng ことにした; duy trì đều đặn lâu nay dùng ことにしている.',
          ),
          fb(
            'Điền đúng cấu trúc: お酒は週末しか飲まない（　　　　　　）。(Tôi giữ nguyên tắc chỉ uống rượu cuối tuần)',
            'ことにしている',
            'Vない + ことにしている diễn tả quy tắc cá nhân duy trì đều đặn.',
          ),
        ],
      },
    ],
  },

  52: {
    add: [
      {
        pattern: '〜っぽい',
        meaningVi: 'Có vẻ giống ~ / hay dễ bị ~ (tính cách, khuynh hướng)',
        structure: '[N / V bỏ ます / Aい bỏ い] + っぽい',
        explanation:
          'Diễn tả tính chất "giống như ~" hoặc khuynh hướng tính cách rất dễ nảy sinh trạng thái nào đó (thường mang sắc thái hơi tiêu cực như 怒りっぽい hay nổi cáu, 忘れっぽい hay quên, 子供っぽい trẻ con). Phân biệt với 〜ぎみ (chớm bệnh/trạng thái nhất thời) và 〜がち (tình trạng lặp lại nhiều lần).',
        examples: [
          {
            jp: '最近、年齢のせいか少し忘れっぽくなってきた。',
            reading: 'さいきん、ねんれいのせいかすこしわすれっぽくなってきた。',
            vi: 'Gần đây, chẳng biết có phải do tuổi tác không mà tôi hơi bị hay quên.',
          },
          {
            jp: '彼は普段優しいが、疲れると怒りっぽくなる。',
            reading: 'かれはふだんやさしいが、つかれるとおこりっぽくなる。',
            vi: 'Bình thường anh ấy hiền, nhưng hễ mệt là rất dễ cáu.',
          },
          {
            jp: 'このスープは少し水っぽくて、あまり味がしない。',
            reading: 'このスープはすこしみずっぽくて、あまりあじがしない。',
            vi: 'Món súp này hơi bị loãng vị nước nên không đậm đà lắm.',
          },
        ],
        exercises: [
          ch(
            'Từ nào diễn tả người "rất dễ nổi nóng" trong tiếng Nhật?',
            ['怒りっぽい', '怒りぎみ', '怒りがち', '怒りっぱなし'],
            '怒りっぽい',
            'Khuynh hướng tính cách hay tức giận cố hữu dùng V bỏ ます + っぽい (怒りっぽい).',
          ),
          ch(
            'あの人は３０歳なのに、考え方まだ少し子供（　　）。',
            ['っぽい', 'ぎみだ', 'かけだ', 'にすぎない'],
            'っぽい',
            'Danh từ + っぽい (子供っぽい) mang nghĩa "có nét giống trẻ con / trẻ con".',
          ),
          fb(
            'Điền hậu tố phù hợp: 疲れ（　　） (có dấu hiệu hơi mệt mỏi nhất thời dùng ぎみ) vs 忘れ（　　） (tính hay quên cố hữu — điền từ còn lại cho câu: 最近忘れ＿＿。)',
            'っぽい',
            'Tính chất hay quên đi với V bỏ ます + っぽい → 忘れっぽい.',
          ),
        ],
      },
    ],
  },

  53: {
    add: [
      {
        pattern: '〜ばかりに',
        meaningVi: 'Chỉ vì ~ mà dẫn đến kết quả đáng tiếc',
        structure: '[Thể thông thường / Aな・N (な/である)] + ばかりに',
        explanation:
          'Nhấn mạnh một nguyên nhân duy nhất ("chỉ tại vì...") đã kéo theo hệ quả xấu ngoài mong muốn hoặc khiến người nói ân hận. Kết quả vế sau luôn mang sắc thái tiêu cực.',
        examples: [
          {
            jp: '電車が５分遅れたばかりに、大事な面接に間に合わなかった。',
            reading: 'でんしゃが５ふんおくれたばかりに、だいじなめんせつにまにあわなかった。',
            vi: 'Chỉ vì tàu trễ có 5 phút mà tôi đã lỡ mất buổi phỏng vấn quan trọng.',
          },
          {
            jp: '確認を怠ったばかりに、大きなトラブルになってしまった。',
            reading: 'かくにんをおこたったばかりに、おおきなトラブルになってしまった。',
            vi: 'Chỉ vì lơ là kiểm tra mà đã gây ra rắc rối lớn.',
          },
          {
            jp: '一言余計なことを言ったばかりに、友人を傷つけてしまった。',
            reading: 'ひとことよけいなことをいったばかりに、ゆうじんをきずつけてしまった。',
            vi: 'Chỉ vì lỡ nói thừa một câu mà tôi đã làm bạn mình tổn thương.',
          },
        ],
        exercises: [
          ch(
            '寝坊して家を５分遅く出た（　　）、最終電車に乗り遅れてしまった。',
            ['ばかりに', 'おかげで', 'かわりに', 'とおりに'],
            'ばかりに',
            'Chỉ vì một nguyên nhân dẫn tới kết quả tệ ngoài ý muốn dùng 〜ばかりに.',
          ),
          ch(
            'Câu nào dùng ĐÚNG sắc thái của 〜ばかりに?',
            [
              '傘を持っていなかったばかりに、びしょ濡れになって風邪をひいた。',
              '毎日練習したばかりに、日本語が上手になった。',
              '先生のおかげたばかりに、合格できた。',
              '天気予報によるとばかりに、今日は晴れる。',
            ],
            '傘を持っていなかったばかりに、びしょ濡れになって風邪をひいた。',
            '〜ばかりに luôn đi với hệ quả xấu/đáng tiếc; kết quả tốt dùng 〜おかげで.',
          ),
          fb(
            'Điền mẫu thích hợp: 鍵を忘れた（　　　）、家に入れなくなった。(Chỉ vì quên chìa khóa mà không vào được nhà)',
            'ばかりに',
            'Thể thông thường quá khứ + ばかりに diễn tả nguyên nhân duy nhất gây hậu quả xấu.',
          ),
        ],
      },
    ],
  },

  54: {
    add: [
      {
        pattern: '〜わけだ',
        meaningVi: 'Thảo nào / hèn chi / suy ra đương nhiên là ~',
        structure: '[Thể thông thường / Aな・N (な/である)] + わけだ',
        explanation:
          'Dùng khi người nói tiếp nhận một thông tin, bối cảnh hay sự thật nào đó rồi hiểu ra ngay kết quả hợp logic ("thảo nào mà...", "tính ra là..."). Phân biệt với 〜わけがない (không thể nào) và 〜わけではない (không hẳn là).',
        examples: [
          {
            jp: '毎日８時間も勉強しているなら、日本語が上手なわけだ。',
            reading: 'まいにち８じかんもべんきょうしているなら、にほんごがじょうずなわけだ。',
            vi: 'Nếu ngày nào cũng học tận 8 tiếng thì thảo nào tiếng Nhật giỏi thế.',
          },
          {
            jp: 'Aさんは日本に１０年住んでいるそうだ。日本の文化に詳しいわけだ。',
            reading: 'Aさんはにほんに１０ねんすんでいるそうだ。にほんのぶんかにくわしいわけだ。',
            vi: 'Nghe nói anh A sống ở Nhật 10 năm rồi. Hèn chi anh ấy am hiểu văn hóa Nhật đến vậy.',
          },
          {
            jp: '１日３ページ読めば、１か月で約９０ページ進むわけだ。',
            reading: '１にち３ページよめば、１かげつで約９０ページすすむわけだ。',
            vi: 'Nếu mỗi ngày đọc 3 trang thì tính ra một tháng đọc được khoảng 90 trang.',
          },
        ],
        exercises: [
          ch(
            '「彼女はパリで５年も料理を学んだそうですよ。」「道理で、ケーキがこんなに美味しい（　　）。」',
            ['わけだ', 'わけがない', 'わけではない', 'はずがない'],
            'わけだ',
            'Nghe lý do xong hiểu ra kết luận hợp logic ("Thảo nào bánh ngon thế!") dùng 〜わけだ.',
          ),
          ch(
            'Phân biệt bộ ba N3: 「高いからといって、必ずしも良い（　①　）。しかし、職人が一つずつ手作りしているのだから、値段が高い（　②　）。」',
            ['わけではない / わけだ', 'わけがない / わけにはいかない', 'わけだ / わけではない', 'はずだ / わけがない'],
            'わけではない / わけだ',
            '① Phủ định một phần "không hẳn cứ đắt là tốt" (わけではない); ② "nên đương nhiên giá cao" (わけだ).',
          ),
          fb(
            'Điền mẫu kết luận: 部屋がこんなに寒いのも無理はない。窓が開いていた（　　　）。',
            'わけだ',
            'Tìm ra nguyên nhân hợp lý cho hiện tượng trước mắt dùng 〜わけだ.',
          ),
        ],
      },
    ],
  },

  55: {
    replace: [
      {
        targetPatternIncludes: 'たばかり',
        items: [
          {
            pattern: '〜ところだ（るところ・ているところ・たところ）',
            meaningVi: 'Sắp sửa / Đang ngay lúc / Vừa mới (thời điểm khách quan)',
            structure: 'Vる + ところだ ｜ Vている + ところだ ｜ Vた + ところだ',
            explanation:
              'Diễn tả đúng lát cắt thời gian thực tế xung quanh một hành động: Vるところ (ngay trước lúc bắt đầu: sắp sửa), Vているところ (đang đúng cao trào thực hiện), Vたところ (ngay sau khi vừa dứt hành động được vài giây/vài phút).',
            examples: [
              {
                jp: 'すみません、今から会議に出かけるところなので、後でかけ直します。',
                reading: 'すみません、いまからかいぎにでかけるところなので、あとでかけなおします。',
                vi: 'Xin lỗi, ngay lúc này tôi sắp sửa đi họp nên lát nữa tôi sẽ gọi lại.',
              },
              {
                jp: '今ちょうどレポートの最終確認をしているところです。',
                reading: 'いまちょうどレポートのさいしゅうかくにんをしているところです。',
                vi: 'Ngay lúc này tôi vừa đúng lúc đang kiểm tra lần cuối bản báo cáo.',
              },
              {
                jp: 'たった今、駅に着いたところだから、あと５分で着くよ。',
                reading: 'たったいま、えきについたところだから、あと５分でつくよ。',
                vi: 'Mình vừa mới đặt chân tới ga ngay tức thì, khoảng 5 phút nữa là tới chỗ bạn.',
              },
            ],
            exercises: [
              ch(
                'A:「お昼ご飯はもう食べましたか。」 B:「いいえ、ちょうどこれから食べる（　　）です。」',
                ['ところ', 'ばかり', 'つつ', 'まま'],
                'ところ',
                'Ngay sát thời điểm sắp sửa ăn (これから + Vる) phải dùng 〜ところ.',
              ),
              ch(
                'たった今、新しいシステムの設定が終わった（　　）だ。',
                ['ところ', 'わけ', 'もの', 'うち'],
                'ところ',
                'たった今 (ngay vừa tức thì) đi rất khớp với Vたところだ.',
              ),
            ],
          },
          {
            pattern: '〜たばかりだ',
            meaningVi: 'Vừa mới ~ (cảm nhận chủ quan của người nói dù đã qua vài ngày/tháng)',
            structure: 'Vた + ばかりだ / ばかりの + N',
            explanation:
              'Khác với 〜たところ (chỉ tính bằng giây/phút ngay lập tức), 〜たばかり diễn tả cảm giác của người nói rằng sự việc "vừa mới diễn ra", dù thực tế đã qua vài ngày, vài tuần hay vài tháng (ví dụ: mới tốt nghiệp tháng trước, mới chuyển nhà tuần trước). Có thể bổ nghĩa trực tiếp cho danh từ dạng 〜たばかりのN.',
            examples: [
              {
                jp: '先月日本に来たばかりなので、まだ電車の乗り方がよくわからない。',
                reading: 'せんげつにほんにきたばかりなので、まだでんしゃののりかたがよくわからない。',
                vi: 'Vì mới sang Nhật tháng trước nên tôi vẫn chưa rành cách đi tàu điện lắm.',
              },
              {
                jp: 'このパソコンは先週買ったばかりなのに、もう調子が悪い。',
                reading: 'このパソコンはせんしゅうかったばかりなのに、もうちょうしがわるい。',
                vi: 'Chiếc máy tính này mới mua tuần trước thế mà đã trục trặc rồi.',
              },
              {
                jp: '焼きたてのパンや、入れたばかりのコーヒーは香りがいい。',
                reading: 'やきたてのパンや、いれたばかりのコーヒーはかおりがいい。',
                vi: 'Bánh mì mới nướng và cà phê vừa mới pha có hương thơm thật dễ chịu.',
              },
            ],
            exercises: [
              ch(
                'Câu nào CHỈ có thể dùng 〜たばかり mà KHÔNG thể dùng 〜たところ?',
                [
                  '去年結婚した（　　）の新婚夫婦だ。',
                  'たった今家に帰った（　　）だ。',
                  'ちょうど今ご飯を食べ終わった（　　）です。',
                  '駅を今出た（　　）なので、すぐ着きます。',
                ],
                '去年結婚した（　　）の新婚夫婦だ。',
                'Khoảng thời gian dài như 去年 (năm ngoái) hay bổ nghĩa + の + N chỉ dùng được với 〜たばかり.',
              ),
              ch(
                '彼は大学を卒業した（　　）の新入社員なので、先輩の指導が必要だ。',
                ['ばかり', 'ところ', 'まま', 'きり'],
                'ばかり',
                'Trước N có trợ từ の (〜たばかりのN) là cấu trúc đặc trưng của 〜たばかり.',
              ),
            ],
          },
        ],
      },
    ],
  },

  56: {
    add: [
      {
        pattern: '〜ば〜ほど',
        meaningVi: 'Càng ~ thì càng ~',
        structure: '[Vば / Aければ / Aなら] + [Vる / Aい / Aな] + ほど',
        explanation:
          'Diễn tả mối quan hệ tỉ lệ thuận: khi mức độ ở vế điều kiện tăng lên thì kết quả ở vế sau cũng tăng hoặc thay đổi tương ứng ("càng học càng thấy thú vị", "càng nhiều càng tốt"). Vế trước chia thể điều kiện ば, vế sau lặp lại chính động từ/tính từ đó ở thể thường + ほど (có thể thêm 〜なら〜ほど với tính từ đuôi な).',
        examples: [
          {
            jp: '日本語は勉強すればするほど、奥が深くて面白くなる。',
            reading: 'にほんごはべんきょうすればするほど、おくがふかくておもしろくなる。',
            vi: 'Tiếng Nhật càng học thì càng thấy sâu sắc và thú vị.',
          },
          {
            jp: '部屋は広ければ広いほど快適だが、家賃も高くなる。',
            reading: 'へやはひろければひろいほどかいてきだが、やちんもたかくなる。',
            vi: 'Phòng càng rộng thì càng thoải mái, nhưng tiền thuê cũng đắt hơn.',
          },
          {
            jp: '駅からの距離は近ければ近いほど便利だ。',
            reading: 'えきからのきょりはちかければちかいほどべんりだ。',
            vi: 'Khoảng cách từ nhà ga càng gần thì càng tiện lợi.',
          },
        ],
        exercises: [
          ch(
            'この仕事は経験を積めば（　　）、コツがつかめて楽になる。',
            ['積むほど', '積んだほど', '積むほどに', '積むくらい'],
            '積むほど',
            'Cấu trúc chuẩn lặp lại cùng động từ: Vば + Vる + ほど → 積めば積むほど.',
          ),
          ch(
            'Chọn đáp án đúng hoàn chỉnh câu "Tiền lương càng cao càng tốt": 給料は高ければ（　　）。',
            ['高いほどいい', '高くてほどいい', '高いばかりいい', '高ければほどいい'],
            '高いほどいい',
            'Tính từ đuôi い ghép theo dạng Aければ Aいほど → 高ければ高いほどいい.',
          ),
          fb(
            'Điền tiếp cặp từ tương ứng: 考えれば（　　　　）、答えがわからなくなる。(Càng nghĩ càng không hiểu đáp án)',
            '考えるほど',
            'Vば + Vる + ほど → 考えれば考えるほど.',
          ),
        ],
      },
    ],
  },

  57: {
    add: [
      {
        pattern: '〜というより（むしろ）',
        meaningVi: 'Nói là ~ thì đúng hơn là / thà gọi là B còn hơn A',
        structure: '[N / Thể thông thường] + というより（むしろ） + B',
        explanation:
          'Dùng để chỉnh lại cách gọi hoặc đánh giá chưa thật sát: bác bỏ nhẹ nhận định A vì thấy diễn đạt B mới chính xác hơn với bản chất sự việc ("nói là A thì không hẳn, đúng hơn phải là B").',
        examples: [
          {
            jp: 'あの店はレストランというより、おしゃれなカフェといった感じだ。',
            reading: 'あのみせはレストランというより、おしゃれなカフェといったかんじだ。',
            vi: 'Quán đó nói là nhà hàng thì đúng hơn là một quán cà phê sành điệu.',
          },
          {
            jp: '彼女の態度は冷たいというより、むしろ人見知りなだけだと思う。',
            reading: 'かのじょのたいどはつめたいというより、むしろひとみしりなだけだとおもう。',
            vi: 'Tôi nghĩ thái độ của cô ấy không phải lạnh lùng, mà đúng hơn chỉ là hay ngại người lạ thôi.',
          },
          {
            jp: '今日の会議は議論というより、上司からの一方的な報告だった。',
            reading: 'きょうのかいぎはぎろんというより、じょうしからのいっぽうてきなほうこくだった。',
            vi: 'Cuộc họp hôm nay nói là thảo luận thì đúng hơn là màn báo cáo một chiều từ sếp.',
          },
        ],
        exercises: [
          ch(
            'あの二人は恋人（　　）、長い付き合いの親友のように見える。',
            ['というより', 'にもかかわらず', 'くせに', 'せいで'],
            'というより',
            'Nhận xét lại A không chính xác bằng B ("nói là người yêu thì đúng hơn là bạn thân") dùng 〜というより.',
          ),
          ch(
            '彼の部屋は狭い（　　）、物が多すぎて狭く見えるだけだ。',
            ['というより', 'ものの', 'わりに', 'おかげで'],
            'というより',
            'Tính từ thể thường + というより dùng để sửa cách đánh giá chính xác hơn.',
          ),
          fb(
            'Điền mẫu thích hợp: 彼は先生（　　　　）、良き相談相手のような存在だ。',
            'というより',
            'N + というより diễn tả "nói là ~ thì đúng hơn là...".',
          ),
        ],
      },
    ],
  },

  58: {
    replace: [
      {
        targetPatternIncludes: 'てばかりいる',
        items: [
          {
            pattern: '〜てばかりいる',
            meaningVi: 'Cứ suốt ngày chỉ toàn làm ~ (chê trách, bất mãn)',
            structure: 'Vて + ばかりいる / ばかりいないで',
            explanation:
              'Diễn tả việc ai đó lặp đi lặp lại mãi một hành động (thường không nên làm quá nhiều như chơi game, xem tivi, phàn nàn) mà bỏ bê việc chính cần làm. Thường mang sắc thái phê phán nhẹ của người nói.',
            examples: [
              {
                jp: '弟は夏休みに入ってから、家でゲームをしてばかりいる。',
                reading: 'おとうとはなつやすみにはいってから、いえでゲームをしてばかりいる。',
                vi: 'Em trai tôi từ lúc nghỉ hè tới giờ ở nhà suốt ngày chỉ toàn chơi game.',
              },
              {
                jp: '失敗を恐れて迷ってばかりいないで、まずは行動してみよう。',
                reading: 'しっぱいをおそれてまよってばかりいないで、まずはこうどうしてみよう。',
                vi: 'Đừng cứ suốt ngày chần chừ sợ thất bại mãi, hãy thử hành động trước xem sao.',
              },
              {
                jp: '最近甘いものばかり食べているせいか、少し太ってしまった。',
                reading: 'さいきんあまいものばかりたべているせいか、すこしふとってしまった。',
                vi: 'Dạo này chẳng biết có phải do suốt ngày ăn đồ ngọt không mà tôi hơi tăng cân rồi.',
              },
            ],
            exercises: [
              ch(
                '兄は試験前なのに、勉強もせず漫画を（　　）。',
                ['読んでばかりいる', '読むばかりだ', '読んだきりだ', '読むほどだ'],
                '読んでばかりいる',
                'Chê ai đó lặp đi lặp lại hành động suốt ngày dùng Vて + ばかりいる.',
              ),
              ch(
                '文句ばかり（　　）、自分で改善案を出してください。',
                ['言っていないで', '言うばかりで', '言ったばかりで', '言うきりなくて'],
                '言っていないで',
                'Khuyên đừng cứ suốt ngày than phiền mãi dùng Vてばかりいないで.',
              ),
            ],
          },
          {
            pattern: '〜ばかりだ',
            meaningVi: 'Ngày càng chỉ có tăng thêm / xấu đi theo một chiều',
            structure: 'Vる (động từ biểu thị sự biến đổi) + ばかりだ',
            explanation:
              'Khác với 〜てばかりいる (lặp đi lặp lại hành động), Vる + ばかりだ đi với các động từ biến đổi như 増える (tăng), 減る (giảm), 悪くなる (xấu đi), 高くなる (đắt lên) để diễn tả xu hướng chuyển biến liên tục theo một chiều, thường là chiều hướng tiêu cực hoặc đáng lo.',
            examples: [
              {
                jp: '都会の人口は減るどころか、年々増えるばかりだ。',
                reading: 'とかいのじんこうはへるどころか、ねんねんふえるばかりだ。',
                vi: 'Dân số thành thị chẳng những không giảm mà năm nào cũng chỉ có tăng thêm.',
              },
              {
                jp: '円安の影響で、輸入食品の値段が上がるばかりだ。',
                reading: 'えんやすのえいきょうで、ゆにゅうしょくひんのねだんがあがるばかりだ。',
                vi: 'Do ảnh hưởng của đồng yên yếu, giá thực phẩm nhập khẩu ngày càng leo thang.',
              },
              {
                jp: '運動不足のままでは、体力が落ちるばかりですよ。',
                reading: 'うんどうぶそくのままでは、たいりょくがおちるばかりですよ。',
                vi: 'Nếu cứ thiếu vận động thế này thì thể lực sẽ ngày càng đi xuống đấy.',
              },
            ],
            exercises: [
              ch(
                '対策を立てなければ、地球の環境問題はますます深刻に（　　）。',
                ['なるばかりだ', 'なってばかりいる', 'なったところだ', 'なるきりだ'],
                'なるばかりだ',
                'Xu hướng ngày càng nghiêm trọng dần lên theo một chiều dùng Vる + ばかりだ.',
              ),
              ch(
                'Phân biệt sắc thái: 1) 物価が上がる（　①　）だ。 2) 彼は言い訳をして（　②　）いる。',
                ['ばかり / ばかり', 'ばかりいる / ばかりだ', 'ところ / ばかり', 'ほど / ばかり'],
                'ばかり / ばかり',
                '① 上がるばかりだ (ngày càng tăng); ② 言い訳をしてばかりいる (suốt ngày chỉ biết bào chữa).',
              ),
            ],
          },
        ],
      },
    ],
  },

  59: {
    add: [
      {
        pattern: '特殊な尊敬語・謙譲語（いらっしゃる・伺う・拝見する）',
        meaningVi: 'Động từ Tôn kính ngữ & Khiêm nhường ngữ bất quy tắc cốt lõi',
        structure: 'Tôn kính: いらっしゃる・おっしゃる・ご覧になる・召し上がる ｜ Khiêm nhường: 参る・伺う・拝見する・申す',
        explanation:
          'Bên cạnh quy tắc chung お＋Vます＋になる và お＋Vます＋する, một nhóm động từ tần suất cao ở công sở bắt buộc dùng từ vựng riêng biệt. Nhóm Tôn kính ngữ dùng cho hành động của cấp trên/khách hàng (いらっしゃる = đi/đến/có mặt, おっしゃる = nói, ご覧になる = xem, 召し上がる = ăn/uống). Nhóm Khiêm nhường ngữ hạ mình dùng cho hành động của bản thân hướng tới đối phương (参る = đi/đến, 伺う = hỏi/thăm/nghe, 拝見する = xem, 申す = nói/tên là).',
        examples: [
          {
            jp: '部長はただいま会議室にいらっしゃいます。',
            reading: 'ぶちょうはただいまかいぎしつにいらっしゃいます。',
            vi: 'Trưởng phòng hiện đang có mặt ở phòng họp ạ.',
          },
          {
            jp: '送っていただいた企画書を早速拝見いたしました。',
            reading: 'おくっていただいたきかくしょをさっそくはいけんいたしました。',
            vi: 'Tôi đã lập tức xem bản kế hoạch mà anh/chị gửi ạ.',
          },
          {
            jp: '明日そちらの会社へ伺ってもよろしいでしょうか。',
            reading: 'あしたそちらのかいしゃへうかがってもよろしいでしょうか。',
            vi: 'Ngày mai tôi xin phép ghé thăm công ty quý vị có được không ạ?',
          },
        ],
        exercises: [
          ch(
            'Khi muốn nói trang trọng với khách: "Ngài đã xem tài liệu chưa ạ?", ta dùng động từ nào?',
            ['ご覧になりましたか', '拝見しましたか', 'お見せになりましたか', '見られましたか'],
            'ご覧になりましたか',
            'Tôn kính ngữ của 見ます là ご覧になる (còn 拝見する là khiêm nhường ngữ dùng cho chính mình).',
          ),
          ch(
            'Nhân viên nói với sếp về lịch mình sẽ tới công ty đối tác: 「明日の午後、取引先へ（　　）。」',
            ['伺います', 'いらっしゃいます', 'おいでになります', '召し上がります'],
            '伺います',
            'Hành động của bản thân đi tới thăm/gặp đối tác phải dùng khiêm nhường ngữ 伺います.',
          ),
          fb(
            'Điền đúng động từ khiêm nhường ngữ của 見ます: 先生の本を（　　　）しました。(Em đã đọc/xem sách của thầy ạ)',
            '拝見',
            'Xem tài liệu/sách của người trên dùng khiêm nhường ngữ 拝見する.',
          ),
        ],
      },
    ],
  },

  60: {
    add: [
      {
        pattern: '〜に対して（は）',
        meaningVi: 'Đối với ~ / trái ngược lại với ~',
        structure: '[Danh từ] + に対して（は / も） / に対する + N',
        explanation:
          'Diễn tả thái độ, hành động hoặc tình cảm hướng về một đối tượng cụ thể (người, vấn đề, yêu cầu), phân biệt rõ với 〜にとって (đánh giá từ lập trường/góc nhìn của đối tượng đó). Ngoài ra, giữa hai vế câu, 〜に対して còn mang nghĩa đối lập ("trong khi A... thì trái lại B...").',
        examples: [
          {
            jp: 'お客様に対して、いつも丁寧な言葉遣いを心がけています。',
            reading: 'おきゃくさまにたいして、いつもていねいなことばづかいをこころがけています。',
            vi: 'Đối với khách hàng, tôi luôn chú ý dùng lời lẽ lịch sự.',
          },
          {
            jp: '質問に対する答えは、資料の最後のページに書いてあります。',
            reading: 'しつもんにたいするこたえは、しりょうのさいごのページにかいてあります。',
            vi: 'Câu trả lời đối với câu hỏi có ghi ở trang cuối của tài liệu.',
          },
          {
            jp: '兄が外向的で明るいのに対して、弟はおとなしくて静かだ。',
            reading: 'あにががいこうてきであかるいのに対して、おとうとはおとなしくてしずかだ。',
            vi: 'Trái với người anh hướng ngoại hoạt bát, người em lại hiền lành trầm tính.',
          },
        ],
        exercises: [
          ch(
            'Chọn đúng cặp phân biệt にとって vs に対して: 「留学生（　①　）、敬語は難しい。」「先生の質問（　②　）、正しく答えた。」',
            ['にとって / に対して', 'に対して / にとって', 'について / にとって', 'によって / に対して'],
            'にとって / に対して',
            '① Đứng từ lập trường du học sinh thấy kính ngữ khó → にとって; ② Hành động trả lời hướng tới câu hỏi → に対して.',
          ),
          ch(
            '日本の人口が減少し続けている（　　）、世界の人口は増加している。',
            ['のに対して', 'にとって', 'について', 'のおかげで'],
            'のに対して',
            'Nối hai sự kiện tương phản đối lập dùng (Thể thường + の) に対して.',
          ),
          fb(
            'Điền dạng bổ nghĩa cho danh từ: 政府の新方針（　　　　）市民の意見は様々だ。(Ý kiến của người dân đối với chính sách mới...)',
            'に対する',
            'Trước danh từ dùng dạng N + に対する + N.',
          ),
        ],
      },
    ],
  },

  // ======================= JLPT N2 (B61–B70) =======================
  61: {
    replace: [
      {
        targetPatternIncludes: 'て以来',
        items: [
          {
            pattern: '〜たびに',
            meaningVi: 'Mỗi lần ~ là lại ~ (quy luật lặp lại)',
            structure: '[Vる / Nの] + たびに',
            explanation:
              'Diễn tả một sự việc hay cảm xúc lặp đi lặp lại không ngoại lệ mỗi khi hành động hoặc dịp ở vế trước xuất hiện.',
            examples: [
              {
                jp: 'この曲を聞くたびに、大学時代の友人を思い出す。',
                reading: 'このきょくをきくたびに、だいがくじだいのゆうじんをおもいだす。',
                vi: 'Mỗi lần nghe bản nhạc này, tôi lại nhớ đến bạn bè thời đại học.',
              },
              {
                jp: '地震が起きるたびに、防災グッズの点検をすることにしている。',
                reading: 'じしんがおきるたびに、ぼうさいグッズのてんけんをすることにしている。',
                vi: 'Cứ mỗi lần có động đất là tôi lại kiểm tra đồ dùng phòng chống thiên tai.',
              },
              {
                jp: '彼は会議のたびに新しい提案を出して、周りを驚かせる。',
                reading: 'かれはかいぎのたびにあたらしいていあんをだして、まわりをおどろかせる。',
                vi: 'Mỗi lần họp anh ấy lại đưa ra đề xuất mới khiến mọi người bất ngờ.',
              },
            ],
            exercises: [
              ch(
                '日本へ出張で来る（　　）、必ず京都の古い友人に会いに行く。',
                ['たびに', 'て以来', '最中に', 'うちに'],
                'たびに',
                'Sự việc lặp lại mỗi lần sang Nhật dùng Vる + たびに.',
              ),
              ch(
                '失敗する（　　）強くなっていくのがプロの選手だ。',
                ['たびに', 'て以来', 'とたんに', 'そばから'],
                'たびに',
                'Mỗi lần vấp ngã lại mạnh mẽ hơn dùng たびに.',
              ),
            ],
          },
          {
            pattern: '〜て以来（ていらい）',
            meaningVi: 'Kể từ khi ~ đến nay (trạng thái kéo dài liên tục)',
            structure: '[Vて / N] + 以来',
            explanation:
              'Lấy một cột mốc quan trọng trong quá khứ làm điểm khởi đầu để nhấn mạnh rằng từ thời điểm đó cho đến hiện tại, một trạng thái hoặc thói quen liên tục không thay đổi. Khác với 〜てから (dùng được cho sự việc vặt ngay trước mắt), 〜て以来 mang tầm thời gian dài hơn.',
            examples: [
              {
                jp: '去年大きな事故を起こして以来、二度とスピード違反はしないと決めた。',
                reading: 'きょねんおおきなじこをおこしていらい、にどとスピードいはんはしないときめた。',
                vi: 'Kể từ sau vụ tai nạn lớn năm ngoái, tôi quyết không bao giờ vi phạm tốc độ nữa.',
              },
              {
                jp: '大学を卒業して以来、彼とは一度も連絡を取っていない。',
                reading: 'だいがくをそつぎょうしていらい、かれとはいちどもれんらくをとっていない。',
                vi: 'Kể từ khi tốt nghiệp đại học đến nay, tôi chưa từng liên lạc với anh ấy lần nào.',
              },
              {
                jp: '先月の停電以来、非常用の懐中電灯をいつも用意している。',
                reading: 'せんげつのていでんいらい、ひじょうようのかいちゅうでんとうをいつもよういしている。',
                vi: 'Từ sau đợt mất điện tháng trước, lúc nào tôi cũng chuẩn bị sẵn đèn pin dự phòng.',
              },
            ],
            exercises: [
              ch(
                'Câu nào KHÔNG phù hợp với 〜て以来?',
                [
                  '朝ご飯を食べて以来、学校へ行きます。',
                  '日本に来て以来、ずっとこの町に住んでいる。',
                  '入社して以来、一度も遅刻したことがない。',
                  'あの映画を見て以来、歴史に興味を持つようになった。',
                ],
                '朝ご飯を食べて以来、学校へ行きます。',
                'Các hành động nối tiếp trong 1 buổi ngắn dùng 〜てから, không dùng 〜て以来.',
              ),
              ch(
                '体調を崩して（　　）、毎日欠かさずウォーキングを続けている。',
                ['以来', 'たびに', '最中に', 'たとたんに'],
                '以来',
                'Cột mốc quá khứ kéo dài trạng thái tới hiện tại dùng Vて + 以来.',
              ),
            ],
          },
        ],
      },
    ],
  },

  62: {
    add: [
      {
        pattern: '〜だけに',
        meaningVi: 'Chính vì ~ nên càng ~ (tương xứng hợp lý)',
        structure: '[Thể thông thường / Aな・N (な/である)] + だけに',
        explanation:
          'Nhấn mạnh vì có tính chất, lý do đặc biệt ở vế trước nên kết quả ở vế sau là hoàn toàn xứng đáng hoặc mạnh mẽ hơn gấp bội ("chính vì kỳ vọng quá nhiều nên khi thất bại càng hụt hẫng", "đắt tiền nên chất lượng đúng là khác hẳn").',
        examples: [
          {
            jp: '長い間努力してきただけに、合格を知ったときの喜びは格別だった。',
            reading: 'ながいあいだどりょくしてきただけに、ごうかくをしったときのよろこびはかくべつだった。',
            vi: 'Chính vì đã nỗ lực suốt thời gian dài nên niềm vui lúc biết tin đỗ thật đặc biệt.',
          },
          {
            jp: 'あの店は値段が高いだけに、食材の質もサービスも一流だ。',
            reading: 'あのみせはねだんがたかいだけに、しょくざいのしつもサービスもいちりゅうだ。',
            vi: 'Quán đó giá cao tương xứng với việc nguyên liệu và dịch vụ đều thuộc hàng nhất đẳng.',
          },
          {
            jp: '期待が大きかっただけに、試合に負けたショックは大きかった。',
            reading: 'きたいがおおきかっただけに、しあいにまけたショックはおおきかった。',
            vi: 'Chính vì đặt kỳ vọng lớn nên cú sốc thua trận cũng lớn theo.',
          },
        ],
        exercises: [
          ch(
            '有名なシェフが経営するレストラン（　　）、予約を取るのが非常に難しい。',
            ['だけに', 'につき', 'あまり', 'ものの'],
            'だけに',
            'Kết quả tương xứng một cách tự nhiên với tính chất đặc biệt ở vế trước dùng 〜だけに.',
          ),
          ch(
            '普段は温厚な部長が怒った（　　）、今回のミスはかなり深刻に違いない。',
            ['だけに', 'ことから', 'ゆえの', 'もので'],
            'だけに',
            'Chính vì bình thường hiền mà lần này nổi giận nên suy ra chuyện hẳn phải rất nghiêm trọng.',
          ),
          fb(
            'Điền mẫu tương xứng: 準備に時間がかかった（　　　）、素晴らしいイベントになった。',
            'だけに',
            'Thể thông thường + だけに nhấn mạnh kết quả xứng đáng với công sức.',
          ),
        ],
      },
    ],
  },

  63: {
    add: [
      {
        pattern: '〜上は（うえは）',
        meaningVi: 'Một khi đã ~ thì đương nhiên phải / không thể không ~',
        structure: '[Vる / Vた] + 上は',
        explanation:
          'Dùng khi người nói xác định rõ một sự kiện đã thành sự thật hoặc đã quyết định xong xuôi (thường là cam kết, ký hợp đồng, tham gia thi đấu), kéo theo vế sau là nghĩa vụ, quyết tâm hoặc điều tất yếu phải làm ("một khi đã ký tên thì phải chịu trách nhiệm"). Phân biệt với 〜上で (sau khi làm A rồi mới làm bước B).',
        examples: [
          {
            jp: '契約書に署名した上は、決められた条件を最後まで守らなければならない。',
            reading: 'けいやくしょにしょめいしたうえは、きめられたじょうけんをさいごまでまもらなければならない。',
            vi: 'Một khi đã ký vào bản hợp đồng thì phải tuân thủ các điều kiện đã định đến cùng.',
          },
          {
            jp: '大会に出ると決めた上は、優勝を目指して全力で練習しよう。',
            reading: 'たいかいにでるときめたうえは、ゆうしょうをめざしてぜんりょくでれんしゅうしよう。',
            vi: 'Một khi đã quyết định tham gia giải đấu thì hãy tập luyện hết mình hướng tới chức vô địch.',
          },
          {
            jp: '引き受けた上は、途中で投げ出すわけにはいかない。',
            reading: 'ひきうけたうえは、とちゅうでなげだすわけにはいかない。',
            vi: 'Một khi đã nhận lời thì không thể bỏ dở giữa chừng được.',
          },
        ],
        exercises: [
          ch(
            'Phân biệt cặp B63: 1) 内容をよく確認した（　①　）、サインしてください。 2) 引き受けた（　②　）、責任を持ってやり遂げる。',
            ['上で / 上は', '上は / 上で', '次第 / 限り', '限り / 次第'],
            '上で / 上は',
            '① Quy trình làm A xong rồi mới làm B dùng 〜上で; ② Một khi đã nhận việc thì phải có trách nhiệm dùng 〜上は.',
          ),
          ch(
            '留学する決意をした（　　）、語学力の向上に努めるつもりだ。',
            ['上は', '上で', 'ことから', '最中に'],
            '上は',
            'Quyết tâm mạnh mẽ dựa trên quyết định đã chốt dùng 〜上は.',
          ),
          fb(
            'Điền đúng tiểu từ sau 上: チームの一員として選ばれた（　　）、全力を尽くします。',
            '上は',
            'Vた + 上は diễn tả "một khi đã được chọn thì...".',
          ),
        ],
      },
    ],
  },

  64: {
    add: [
      {
        pattern: '〜に反して（にはんして）',
        meaningVi: 'Trái ngược với (dự đoán / kỳ vọng / quy định)',
        structure: '[Danh từ] + に反して / に反する + N / に反し',
        explanation:
          'Diễn tả kết quả thực tế diễn ra trái ngược hoàn toàn với mong đợi, dự báo, lời khuyên hoặc quy tắc đặt ra trước đó ("trái với dự báo thời tiết", "vi phạm điều lệ"). Hay đi với từ 予想, 期待, 意思, 規則.',
        examples: [
          {
            jp: '天気予報に反して、週末はずっと快晴が続いた。',
            reading: 'てんきよほうにはんして、しゅうまつはずっとかいせいがつづいた。',
            vi: 'Trái với dự báo thời tiết, suốt cuối tuần trời nắng đẹp liên tục.',
          },
          {
            jp: '親の期待に反し、彼は安定した仕事を辞めて起業の道を選んだ。',
            reading: 'おやのきたいにはんし、かれはあんていしたしごとをやめてきぎょうのみちをえらんだ。',
            vi: 'Trái với kỳ vọng của cha mẹ, anh ấy đã nghỉ công việc ổn định để chọn con đường khởi nghiệp.',
          },
          {
            jp: '会社の規則に反する行為をしたため、厳重に注意された。',
            reading: 'かいしゃのきそくにはんするこういをしたため、げんじゅうにちゅういされた。',
            vi: 'Vì đã có hành vi trái với quy định của công ty nên anh ta bị nhắc nhở nghiêm khắc.',
          },
        ],
        exercises: [
          ch(
            '世間の予想（　　）、無名だったその小説が大ヒットを記録した。',
            ['に反して', 'をもとに', 'に応じて', 'にしたがって'],
            'に反して',
            'Thực tế diễn ra ngược lại dự đoán chung (予想に反して) dùng 〜に反して.',
          ),
          ch(
            'ルール（　　）行動をとった選手は、試合から退場させられた。',
            ['に反する', 'に反しての', '反面の', '一方で'],
            'に反する',
            'Bổ nghĩa cho danh từ 行動 dùng N + に反する + N.',
          ),
          fb(
            'Điền cụm đúng: 多くの人の予想（　　　　）、チームは見事逆転勝利を収めた。',
            'に反して',
            'Trái với dự đoán của nhiều người dùng 予想に反して.',
          ),
        ],
      },
    ],
  },

  65: {
    replace: [
      {
        targetPatternIncludes: 'わたって',
        items: [
          {
            pattern: '〜にわたって（にわたる）',
            meaningVi: 'Trải dài suốt (khoảng thời gian, phạm vi không gian, lĩnh vực)',
            structure: '[Danh từ chỉ thời gian / địa điểm / lĩnh vực] + にわたって / にわたる + N',
            explanation:
              'Diễn tả quy mô rộng lớn của một sự việc bao trùm toàn bộ khoảng thời gian dài, khu vực rộng hoặc nhiều hạng mục khác nhau ("trong suốt 5 năm", "trên toàn quốc", "trên nhiều lĩnh vực").',
            examples: [
              {
                jp: '調査は３年間にわたって慎重に行われた。',
                reading: 'ちょうさは３ねんかんにわたってしんちょうにおこなわれた。',
                vi: 'Cuộc điều tra đã được tiến hành thận trọng trong suốt 3 năm trời.',
              },
              {
                jp: '関東地方全域にわたる大規模な停電が発生した。',
                reading: 'かんとうちほうぜんいきにわたるだいきぼなていでんがはっせいした。',
                vi: 'Một vụ mất điện quy mô lớn trải rộng toàn bộ vùng Kanto đã xảy ra.',
              },
              {
                jp: '議論は経済や教育など多方面にわたった。',
                reading: 'ぎろんはけいざいやきょういくなどたほうめんにわたった。',
                vi: 'Cuộc thảo luận trải rộng trên nhiều phương diện như kinh tế và giáo dục.',
              },
            ],
            exercises: [
              ch(
                '台風の影響で、広い地域（　　）交通機関が乱れている。',
                ['にわたって', 'にかけては', 'をもとに', 'に応じて'],
                'にわたって',
                'Phạm vi rộng (広い地域) nhấn mạnh sự bao trùm dùng 〜にわたって.',
              ),
              ch(
                '半年（　　）交渉の結果、ようやく合意に達した。',
                ['にわたる', 'にかけての', 'をめぐって', 'にもとづく'],
                'にわたる',
                'Bổ nghĩa cho danh từ 交渉 dùng khoảng thời gian + にわたる + N.',
              ),
            ],
          },
          {
            pattern: '〜にかけては',
            meaningVi: 'Nếu xét riêng về lĩnh vực / năng lực này thì (không ai bằng)',
            structure: '[Danh từ chỉ lĩnh vực / kỹ năng] + にかけては',
            explanation:
              'Khác hẳn với 〜にわたって (trải dài suốt thời gian/không gian), 〜にかけては đánh giá năng lực nổi trội của một cá nhân hay tổ chức ở một chuyên môn hẹp: vế sau luôn là đánh giá khen ngợi xuất sắc ("nếu nói về khả năng tính nhẩm/ẩm thực thì không ai qua mặt nổi").',
            examples: [
              {
                jp: '外国語の発音の正確さにかけては、クラスで彼の右に出る者はいない。',
                reading: 'がいこくごのはつおんのせいかくさにかけては、クラスでかれのみぎにでるものはいない。',
                vi: 'Nếu nói về độ chuẩn xác trong phát âm ngoại ngữ thì không ai trong lớp vượt qua được cậu ấy.',
              },
              {
                jp: '伝統料理の味にかけては、この老舗の店が一番だと評判だ。',
                reading: 'でんとうりょうりのあじにかけては、このしにせのみせがいちばんだとひょうばんだ。',
                vi: 'Xét về hương vị món ăn truyền thống, quán lâu đời này nổi tiếng là số một.',
              },
              {
                jp: '交渉の粘り強さにかけては、部長は社内でも一目置かれている。',
                reading: 'こうしょうのねばりづよさにかけては、ぶちょうはしゃないでもいちもくおかれている。',
                vi: 'Về độ bền bỉ trong đàm phán, trưởng phòng luôn được nể trọng trong toàn công ty.',
              },
            ],
            exercises: [
              ch(
                'Phân biệt cặp B65: 1) 長年（　①　）研究。 2) プログラミングの速さ（　②　）誰にも負けない。',
                ['にわたる / にかけては', 'にかけては / にわたって', 'にわたって / に応じて', 'をもとに / にかけては'],
                'にわたる / にかけては',
                '① Thời gian trải dài → にわたる; ② Khen ngợi năng lực vượt trội ở 1 lĩnh vực → にかけては.',
              ),
              ch(
                'ケーキ作りの技術（　　）、彼女はプロ顔負けの実力を持っている。',
                ['にかけては', 'にわたって', 'をめぐって', 'に応じて'],
                'にかけては',
                'Nhấn mạnh điểm mạnh kỹ năng làm bánh dùng 〜にかけては.',
              ),
            ],
          },
        ],
      },
    ],
  },

  66: {
    add: [
      {
        pattern: '〜ずにはいられない / 〜ないではいられない',
        meaningVi: 'Không thể kìm lòng mà không ~ / buộc phải làm theo thôi thúc tự nhiên',
        structure: 'Vない (bỏ ない) + ずにはいられない / Vない + ではいられない *(する → せずにはいられない)*',
        explanation:
          'Diễn tả một phản ứng tâm lý hoặc sinh lý tự phát khiến người nói "không sao nhịn/kìm được" (như bật cười, bật khóc, lo lắng, lên tiếng). Phân biệt với 〜ざるを得ない (bị quy định hay hoàn cảnh khách quan bên ngoài ép buộc phải làm dù không muốn).',
        examples: [
          {
            jp: '被災地のニュース映像を見て、涙を流さずにはいられなかった。',
            reading: 'ひさいちのニュースえいぞうをみて、なみだをながさずにはいられなかった。',
            vi: 'Xem cảnh tin tức vùng thiên tai, tôi không sao kìm được nước mắt.',
          },
          {
            jp: 'あんなおかしな失敗談を聞いたら、誰でも笑わずにはいられないだろう。',
            reading: 'あんなおかしなしっぱいだんをきいたら、だれでもわらわずにはいられないだろう。',
            vi: 'Nghe câu chuyện lỡ dở hài hước như thế thì ai mà chẳng phải bật cười cho được.',
          },
          {
            jp: '友人の無謀な計画を聞いて、一言注意せずにはいられなかった。',
            reading: 'ゆうじんのむぼうなけいかくをきいて、ひとことちゅういせずにはいられなかった。',
            vi: 'Nghe kế hoạch liều lĩnh của bạn, tôi không thể không góp ý một câu.',
          },
        ],
        exercises: [
          ch(
            '赤ちゃんのかわいい笑顔を見ると、思わず抱きしめ（　　）。',
            ['ずにはいられない', 'ざるを得ない', 'かねない', 'わけにはいかない'],
            'ずにはいられない',
            'Sự thôi thúc tình cảm tự nhiên không kìm được dùng 〜ずにはいられない.',
          ),
          ch(
            'Với động từ する, dạng chia ĐÚNG của 〜ずにはいられない là gì?',
            ['せずにはいられない', 'しずにはいられない', 'すずにはいられない', 'されずにはいられない'],
            'せずにはいられない',
            'Ngoại lệ cố định: する chuyển thành せず (せずにはいられない).',
          ),
          fb(
            'Điền đúng biến thể của 笑う: その話を聞いて（　　　　　　　　）。(Nghe chuyện đó xong không nhịn được cười)',
            '笑わずにはいられなかった',
            '笑う → 笑わ + ずにはいられない (quá khứ なかった).',
          ),
        ],
      },
    ],
  },

  67: {
    add: [
      {
        pattern: '〜はもとより',
        meaningVi: 'A vốn dĩ là đương nhiên, mà ngay cả B cũng ~',
        structure: '[Danh từ A] + はもとより + [Danh từ B] + も',
        explanation:
          'Dạng văn viết trang trọng nâng cấp của 〜はもちろん. Khẳng định đối tượng A là điều hiển nhiên ai cũng biết, đồng thời mở rộng sang đối tượng B ít ngờ tới hoặc phạm vi rộng hơn nữa ("trong nước đã đành, ngay cả ở nước ngoài cũng...").',
        examples: [
          {
            jp: 'このアニメは日本国内はもとより、海外でも高い人気を誇っている。',
            reading: 'このアニメはにほんこくないはもとより、かいがいでもたかいにんきをほこっている。',
            vi: 'Bộ anime này ở trong nước Nhật đã đành, ngay cả ở nước ngoài cũng có lượng người hâm mộ rất đông.',
          },
          {
            jp: '医療の現場では、専門知識はもとより患者への思いやりも求められる。',
            reading: 'いりょうのげんばでは、せんもんちしきはもとよりかんじゃへのおもいやりももとめられる。',
            vi: 'Tại môi trường y tế, kiến thức chuyên môn là đương nhiên, mà tấm lòng quan tâm đến bệnh nhân cũng rất cần thiết.',
          },
          {
            jp: '彼女は英語はもとより、フランス語や中国語も流暢に話す。',
            reading: 'かのじょはえいごはもとより、フランスごやちゅうごくごもりゅうちょうにはなす。',
            vi: 'Cô ấy tiếng Anh khỏi bàn rồi, đến cả tiếng Pháp và tiếng Trung cũng nói lưu loát.',
          },
        ],
        exercises: [
          ch(
            '新しいシステムは若者（　　）、お年寄りにも使いやすいように設計されている。',
            ['はもとより', 'をはじめ', 'を問わず', 'にかかわらず'],
            'はもとより',
            'Người trẻ dễ dùng là đương nhiên (はもとより), ngay cả người lớn tuổi cũng dùng dễ dàng.',
          ),
          ch(
            'Sắp xếp nghĩa chuẩn với câu: 「平日はもとより、休日も混雑している。」',
            [
              'Ngày thường đã đông rồi mà ngày nghỉ cũng đông nốt (tư duy mở rộng: A vốn đã ~ huống chi B).',
              'Chỉ mở cửa ngày thường, ngày nghỉ đóng cửa.',
              'Không kể ngày thường hay ngày nghỉ đều đóng cửa.',
              'Lấy ngày thường làm ví dụ tiêu biểu.',
            ],
            'Ngày thường đã đông rồi mà ngày nghỉ cũng đông nốt (tư duy mở rộng: A vốn đã ~ huống chi B).',
            'A はもとより B も mang nghĩa A đã đành mà ngay cả B cũng thế.',
          ),
          fb(
            'Điền mẫu văn viết tương đương はもちろん: 経験者（　　　　）、初心者も参加可能です。',
            'はもとより',
            'N + はもとより diễn đạt "A đã đành, B cũng...".',
          ),
        ],
      },
    ],
  },

  68: {
    add: [
      {
        pattern: '〜っこない',
        meaningVi: 'Chắc chắn không đời nào ~ (phủ định tuyệt đối thân mật)',
        structure: 'V (bỏ ます) + っこない',
        explanation:
          'Diễn tả sự khẳng định chắc nịch mang tính chủ quan trong hội thoại đời thường rằng việc gì đó "chắc chắn 100% không bao giờ xảy ra / không đời nào làm nổi". Là đối cực thân mật của 〜に決まっている.',
        examples: [
          {
            jp: 'こんなに複雑な漢字、１日で全部覚えられっこないよ。',
            reading: 'こんなにふくざつなかんじ、１にちでぜんぶおぼえられっこないよ。',
            vi: 'Chữ Kanji phức tạp thế này thì làm sao mà nhớ hết trong 1 ngày được chứ.',
          },
          {
            jp: '彼があれほど頑固なのだから、今さら意見を変えっこない。',
            reading: 'かれがあれほどがんこなのだから、いまさらいけんをかえっこない。',
            vi: 'Anh ta bảo thủ đến mức ấy thì giờ có nói gì cũng không đời nào thay đổi ý kiến đâu.',
          },
          {
            jp: 'こんな大雪の日に、時間通りに電車が来っこない。',
            reading: 'こんなおおゆきのひに、じかんどおりにでんしゃがきっこない。',
            vi: 'Trời tuyết rơi dày thế này thì tàu không đời nào tới đúng giờ nổi đâu.',
          },
        ],
        exercises: [
          ch(
            '練習もせずに試合に（　　）。',
            ['勝ちっこない', '勝つに違いない', '勝つに決まっている', '勝つ恐れがある'],
            '勝ちっこない',
            'Không luyện tập thì chắc chắn không đời nào thắng nổi dùng V(bỏ ます) + っこない.',
          ),
          ch(
            'Chia động từ する sang mẫu 〜っこない:',
            ['しっこない', 'すっこない', 'せっこない', 'するっこない'],
            'しっこない',
            'Thể bỏ ます của する là し → しっこない.',
          ),
          fb(
            'Điền đúng dạng V(bỏ ます) + っこない cho できる: こんな難しいパズル、僕には（　　　　　）。',
            'できっこない',
            'できる → でき + っこない.',
          ),
        ],
      },
    ],
  },

  69: {
    add: [
      {
        pattern: '〜にすぎない',
        meaningVi: 'Chẳng qua chỉ là ~ thôi (giảm nhẹ, không đáng kể)',
        structure: '[N / Thể thông thường (bỏ だ)] + にすぎない',
        explanation:
          'Diễn tả rằng điều đang nói thực chất chỉ ở mức độ rất nhỏ, bình thường hoặc mới dừng ở bước ban đầu chứ không to tát như người ta lầm tưởng ("chẳng qua chỉ là tin đồn", "mới chỉ là bước khởi đầu").',
        examples: [
          {
            jp: 'それはまだ噂にすぎないので、信じる必要はない。',
            reading: 'それはまだうわさにすぎないので、しんじるひつようはない。',
            vi: 'Chuyện đó chẳng qua mới chỉ là tin đồn thôi, không cần phải tin làm gì.',
          },
          {
            jp: '今回の成功は、大きな目標に向けた第一歩にすぎない。',
            reading: 'こんかいのせいこうは、おおきなもくひょうにむけただいいっぽにすぎない。',
            vi: 'Thành công lần này chẳng qua mới chỉ là bước đi đầu tiên hướng tới mục tiêu lớn thôi.',
          },
          {
            jp: '私が知っているのは、事件のほんの一部にすぎません。',
            reading: 'わたしがしっているのは、じけんのほんのいちぶにすぎません。',
            vi: 'Những gì tôi biết thực ra chỉ là một phần rất nhỏ của vụ việc thôi ạ.',
          },
        ],
        exercises: [
          ch(
            'この企画はまだアイデアの段階（　　）、これから具体的な計画を立てる。',
            ['にすぎず', 'にほかならず', 'どころではなく', 'ばかりか'],
            'にすぎず',
            'Mới chỉ dừng lại ở mức ý tưởng dùng 〜にすぎない (nối câu 〜にすぎず).',
          ),
          ch(
            'Phân biệt cặp tương phản B69: 「今回の成功は努力の結果（　①　）。しかしこれは長い道のりの始まり（　②　）。」',
            ['にほかならない / にすぎない', 'にすぎない / にほかならない', 'どころか / ばかりか', 'はおろか / にすぎない'],
            'にほかならない / にすぎない',
            '① Khẳng định chắc chắn chính là kết quả nỗ lực → にほかならない; ② Nhấn mạnh mới chỉ là khởi đầu → にすぎない.',
          ),
          fb(
            'Điền mẫu phù hợp: 彼は単なる手伝いをした（　　　　　）。(Anh ấy chẳng qua chỉ phụ giúp thôi)',
            'にすぎない',
            'Động từ thể thông thường + にすぎない.',
          ),
        ],
      },
    ],
  },

  70: {
    add: [
      {
        pattern: '〜につれて',
        meaningVi: 'Cùng với việc ~ thì ~ cũng thay đổi tỉ lệ thuận theo',
        structure: '[Vる / Danh từ (biến đổi)] + につれて',
        explanation:
          'Diễn tả sự biến đổi song song một chiều: khi A thay đổi dần dần thì B cũng thay đổi tương ứng theo. Thường đi với các biến đổi tự nhiên hoặc xã hội ít có chủ đích can thiệp (tuổi tác, mùa, thời gian, tiến bộ kỹ thuật). Phân biệt với 〜に伴って (thường mang quy mô rộng lớn, hành chính/kinh tế hơn).',
        examples: [
          {
            jp: '年を取るにつれて、昔のことを懐かしく思い出すようになった。',
            reading: 'としをとるにつれて、むかしのことをなつかしくおもいだすようになった。',
            vi: 'Càng lớn tuổi dần lên, tôi càng hay hoài niệm nhớ về chuyện ngày xưa.',
          },
          {
            jp: '試験の日が近づくにつれて、緊張が高まってきた。',
            reading: 'しけんのひがちかづくにつれて、きんちょうがたかまってきた。',
            vi: 'Càng đến gần ngày thi, sự căng thẳng lại càng tăng lên.',
          },
          {
            jp: 'スマートフォンの普及につれて、新聞を読む若者が減っている。',
            reading: 'スマートフォンのふきゅうにつれて、しんぶんをよむわかものがへっている。',
            vi: 'Cùng với sự phổ cập của điện thoại thông minh, giới trẻ đọc báo giấy ngày càng giảm.',
          },
        ],
        exercises: [
          ch(
            '山の上へ登っていく（　　）、気温がどんどん下がっていった。',
            ['につれて', 'を通じて', 'を踏まえて', 'に際して'],
            'につれて',
            'Biến đổi liên tục tỉ lệ thuận một chiều (càng leo cao nhiệt độ càng hạ) dùng 〜につれて.',
          ),
          ch(
            '時間が経つ（　　）、悲しかった記憶も少しずつ薄れていく。',
            ['につれて', 'にあたって', 'を通して', 'にもとづいて'],
            'につれて',
            'Thay đổi tâm trạng dần dần theo dòng thời gian dùng 〜につれて.',
          ),
          fb(
            'Điền từ nối phù hợp: 夏が近づく（　　　）、日差しが強くなってきた。',
            'につれて',
            'Biến đổi tự nhiên song song theo mùa dùng Vる + につれて.',
          ),
        ],
      },
    ],
  },

  // ======================= JLPT N1 (B71–B80) =======================
  71: {
    replace: [
      {
        targetPatternIncludes: 'や否や',
        items: [
          {
            pattern: '〜や否や（やいなや）',
            meaningVi: 'Vừa mới ~ là lập tức ~ ngay (văn viết / ký sự)',
            structure: 'Vる + や否や',
            explanation:
              'Diễn tả hành động vế sau xảy ra gần như ngay tức khắc ngay tại khoảnh khắc vế trước vừa chấm dứt ("vừa nghe tiếng chuông reo là chạy ra ngay"). Chỉ kết hợp với động từ thể từ điển Vる và chủ yếu xuất hiện trong văn viết, tường thuật sự kiện đã qua (thì quá khứ ở cuối câu).',
            examples: [
              {
                jp: '授業終了のチャイムが鳴るや否や、学生たちは教室を飛び出した。',
                reading: 'じゅぎょうしゅうりょうのチャイムがなるやいなや、がくせいたちはきょうしつをとびだした。',
                vi: 'Tiếng chuông hết tiết vừa reo lên là đám sinh viên lập tức ùa ra khỏi lớp.',
              },
              {
                jp: '母は帰宅するや否や、休む間もなく夕食の準備に取りかかった。',
                reading: 'はははきたくするやいなや、やすむまもなくゆうしょくのじゅんびにとりかかった。',
                vi: 'Mẹ vừa về tới nhà là chẳng kịp nghỉ ngơi đã bắt tay chuẩn bị bữa tối ngay.',
              },
              {
                jp: 'そのニュースが報道されるや否や、株式市場が大きく反応した。',
                reading: 'そのニュースがほうどうされるやいなや、かぶしきしじょうがおおきくはんのうした。',
                vi: 'Tin tức đó vừa mới được phát đi là thị trường chứng khoán lập tức phản ứng mạnh.',
              },
            ],
            exercises: [
              ch(
                'ドアが開く（　　）、待ち構えていた取材陣が一斉にカメラを向けた。',
                ['や否や', 'そばから', 'たが最後', 'なり'],
                'や否や',
                'Hành động vế sau lập tức bùng phát ngay khoảnh khắc cửa mở (văn tường thuật) dùng Vる + や否や.',
              ),
              ch(
                'Điền dạng kết hợp ĐÚNG với 〜や否や:',
                ['列車が到着するや否や', '列車が到着したや否や', '列車が到着してや否や', '列車到着のや否や'],
                '列車が到着するや否や',
                '〜や否や luôn đi với động từ thể từ điển Vる (ngay cả khi kể chuyện quá khứ).',
              ),
            ],
          },
          {
            pattern: '〜が早いか',
            meaningVi: 'Vừa dứt khoảnh khắc ~ là vút ngay ~ (khẩn trương, kịch tính)',
            structure: '[Vる / Vた] + が早いか',
            explanation:
              'Tương tự 〜や否や nhưng có thể gắn với cả Vる lẫn Vた và thường khắc họa rõ nét hơn sự vội vã, đột ngột hay động tác mạnh mẽ của chủ thể ở vế sau (tuy nhiên vế sau cũng không dùng câu mệnh lệnh, ý chí hay lời mời).',
            examples: [
              {
                jp: '彼は電話を切るが早いか、上着を掴んで部屋を飛び出して行った。',
                reading: 'かれはでんわをきるがはやいか、うわぎをつかんでへやをとびだしていった。',
                vi: 'Anh ta vừa cúp máy xong là vội vàng vơ lấy áo khoác chạy vút ra khỏi phòng.',
              },
              {
                jp: '息子は「ただいま」と言うが早いか、冷蔵庫の前に直行した。',
                reading: 'むすこは「ただいま」というがはやいか、れいぞうこのまえにちょっこうした。',
                vi: 'Con trai tôi vừa nói câu "Con về rồi" là chạy thẳng một mạch tới trước tủ lạnh.',
              },
              {
                jp: 'スタートの合図が鳴ったが早いか、ランナーたちは勢いよく走り出した。',
                reading: 'スタートのあいずがなったがはやいか、ランナーたちはいきおいよくはしりだした。',
                vi: 'Hiệu lệnh xuất phát vừa cất lên là các vận động viên lao vút đi đầy khí thế.',
              },
            ],
            exercises: [
              ch(
                'Câu nào KHÔNG đúng ngữ pháp của 〜が早いか?',
                [
                  '家に着くが早いか、すぐお風呂に入ってください。',
                  '時計が鳴るが早いか、彼はベッドから飛び起きた。',
                  '席を立つが早いか、彼女は早足で立ち去った。',
                  '名前を呼ばれたが早いか、舞台へ駆け上がった。',
                ],
                '家に着くが早いか、すぐお風呂に入ってください。',
                'Mẫu 〜が早いか tường thuật sự việc đã diễn ra đột ngột, không dùng với mệnh lệnh/yêu cầu (てください) ở vế sau.',
              ),
              ch(
                '財布を忘れたことに気づく（　　）、彼は全速力で駅へ引き返した。',
                ['が早いか', 'そばから', 'たが最後', 'にしたところで'],
                'が早いか',
                'Hành động vội vã diễn ra ngay lập tức dùng Vる + が早いか.',
              ),
            ],
          },
        ],
      },
    ],
  },

  72: {
    add: [
      {
        pattern: '〜（よ）うと（も） / 〜（よ）うが',
        meaningVi: 'Cho dù có ~ đi nữa thì cũng không ảnh hưởng / không thay đổi',
        structure: '[V(ý định)] + と（も） / が ｜ [Aかろう / Aな・Nであろう] + と（も） / が',
        explanation:
          'Diễn tả sự nhượng bộ mạnh ở cấp độ văn chương N1: cho dù điều kiện giả định hay hành động ở vế trước có diễn ra thế nào đi nữa, kết quả hay lập trường ở vế sau vẫn kiên định không đổi. Hay đi kèm cặp song song 〜ようが〜まいが (dù làm hay không làm) hoặc nghi vấn từ (誰が何を言おうと dù ai nói gì).',
        examples: [
          {
            jp: '周りが何と言おうと、自分の信じた道を貫くつもりだ。',
            reading: 'まわりがなんといおうと、じぶんのしんじたみちをつらぬくつもりだ。',
            vi: 'Dù xung quanh có nói gì đi nữa, tôi vẫn quyết tâm đi trọn con đường mình tin tưởng.',
          },
          {
            jp: 'たとえどんな困難があろうとも、この計画を諦めるわけにはいかない。',
            reading: 'たとえどんなこんなんがあろうとも、このけいかくをあきらめるわけにはいかない。',
            vi: 'Cho dù có gặp khó khăn thế nào đi nữa, tôi cũng không thể từ bỏ kế hoạch này.',
          },
          {
            jp: '他人が賛成しようが反対しようが、結論はすでに決まっている。',
            reading: 'たにんがさんせいしようがはんたいしようが、けつろんはすでにきまっている。',
            vi: 'Người khác có tán thành hay phản đối đi chăng nữa thì kết luận cũng đã định sẵn rồi.',
          },
        ],
        exercises: [
          ch(
            '誰がどんな批判を（　　）、事実が変わることはない。',
            ['しようと', 'したところで', 'するものの', 'したなりに'],
            'しようと',
            'Nghi vấn từ (誰がどんな〜) + động từ thể ý định (する → しよう) + と mang nghĩa "dù ai có phê phán thế nào đi nữa".',
          ),
          ch(
            'Chọn dạng ghép song song đúng: 雨が（　　）、明日の式典は予定通り行う。',
            ['降ろうが降るまいが', '降っても降らなくてもは', '降るにしろ降らないにしろだ', '降ろうとも降らまいと'],
            '降ろうが降るまいが',
            'Cặp đối xứng N1 cố định: Vようが + Vるまいが ("dù có mưa hay không").',
          ),
          fb(
            'Điền thể ý định của ある vào cấu trúc nhượng bộ văn viết: たとえ何が（　　　　）、約束は守る。(Dù có chuyện gì xảy ra)',
            'あろうと',
            'ある → あろう + と (hoặc あろうとも).',
          ),
        ],
      },
    ],
  },

  73: {
    add: [
      {
        pattern: '〜ないものか / 〜ないものだろうか',
        meaningVi: 'Lẽ nào không có cách nào ~ sao / Ước gì có thể ~ biết bao',
        structure: 'Vない / Vられない + ものか / ものだろうか',
        explanation:
          'Diễn tả nỗi niềm khao khát tha thiết hoặc băn khoăn trăn trở của người nói trước một điều rất khó thành hiện thực ("ước gì có thể tìm ra giải pháp", "lẽ nào không thể giảm bớt gánh nặng này hay sao"). Rất hay dùng với động từ thể khả năng phủ định (できないものか, ならないものか).',
        examples: [
          {
            jp: 'この地域から貧困と争いをなくす方法はないものだろうか。',
            reading: 'このちいきからひんこんとあらそいをなくすほうほうはないものだろうか。',
            vi: 'Chẳng lẽ không có cách nào để xóa bỏ đói nghèo và xung đột khỏi khu vực này hay sao?',
          },
          {
            jp: 'もう少し手軽に手続きを済ませられないものかとずっと考えている。',
            reading: 'もうすこしてがるにてつづきをすませられないものかとずっとかんがえている。',
            vi: 'Tôi cứ trăn trở mãi xem liệu có cách nào hoàn tất thủ tục nhẹ nhàng hơn chút không.',
          },
          {
            jp: 'いつか世界の誰もが安心して暮らせる時代が来ないものか。',
            reading: 'いつかせかいのだれもがあんしんしてくらせるじだいがこないものか。',
            vi: 'Ước gì một ngày nào đó thời đại mà ai trên thế giới cũng được sống bình an sẽ tới.',
          },
        ],
        exercises: [
          ch(
            '毎日の通勤時間をなんとか半分に減らせ（　　）と思いながら満員電車に乗っている。',
            ['ないものか', 'ずにはすまない', 'ようもない', 'てやまない'],
            'ないものか',
            'Mong ước tha thiết một điều khó khăn ("ước gì có thể giảm được một nửa") dùng Vられない + ものか.',
          ),
          ch(
            'Khác biệt sắc thái: 「どうにか誤解を解く手立ては（　　）。」 (Mong ước tìm ra cách tháo gỡ)',
            ['ないものだろうか', 'ようがない', 'てしかるべきだ', 'を禁じ得ない'],
            'ないものだろうか',
            'Vế đầu có どうにか (bằng cách nào đó mong sao) phải kết với 〜ないものだろうか.',
          ),
          fb(
            'Điền đúng cấu trúc khao khát N1: 一日も早く平穏な日常が戻って（　　　　　）。(Mong sao ngày thường bình yên sớm quay lại với 来る)',
            'こないものか',
            '来る → こない + ものか (hoặc こないものだろうか).',
          ),
        ],
      },
    ],
  },

  74: {
    add: [
      {
        pattern: '〜を契機に（して） / 〜を機に',
        meaningVi: 'Lấy ~ làm bước ngoặt / nhân cơ hội ~ mà thay đổi mạnh mẽ',
        structure: '[Danh từ chỉ sự kiện] + を契機に（して） / を契機として',
        explanation:
          'Diễn tả một sự kiện quan trọng đóng vai trò bước ngoặt mang tính lịch sử hoặc thay đổi lớn lao trong đời sống, chính sách hay xã hội. Khác với 〜を皮切りに（して） (khởi đầu một chuỗi sự kiện tiếp theo đồng dạng), 〜を契機に nhấn mạnh bước chuyển biến đổi chiều hướng hoàn toàn mới.',
        examples: [
          {
            jp: '昨年の大きな失敗を契機にして、社内の体制を抜本的に見直すことになった。',
            reading: 'さくねんのおおきなしっぱいをけいきにして、しゃないのたいせいをばっぽんてきにみなおすことになった。',
            vi: 'Lấy thất bại lớn năm ngoái làm bước ngoặt, công ty quyết định rà soát lại toàn diện cơ cấu nội bộ.',
          },
          {
            jp: 'オリンピックの開催を契機として、都市のインフラ整備が一気に進んだ。',
            reading: 'オリンピックのかいさいをけいきとして、としのインフラせいびがいっきにすすんだ。',
            vi: 'Nhân bước ngoặt đăng cai Olympic, việc nâng cấp hạ tầng đô thị đã tiến triển vượt bậc.',
          },
          {
            jp: '定年退職を契機に、長年の夢だった田舎暮らしを始めた。',
            reading: 'ていねんたいしょくをけいきに、ながねんのゆめだったいなかぐらしをはじめた。',
            vi: 'Lấy cột mốc nghỉ hưu làm bước ngoặt, ông ấy bắt đầu cuộc sống thôn quê ấp ủ bấy lâu.',
          },
        ],
        exercises: [
          ch(
            'Phân biệt cặp B74: 1) 東京公演（　①　）、全国ツアーを回る。 2) 大病（　②　）、生活習慣を根本から改めた。',
            ['を皮切りに / を契機に', 'を契機に / を皮切りに', 'に至って / あっての', 'を余儀なくされ / を皮切りに'],
            'を皮切りに / を契機に',
            '① Mở màn chuỗi lưu diễn đồng loạt dùng を皮切りに; ② Sự kiện bước ngoặt làm thay đổi thói quen dùng を契機に.',
          ),
          ch(
            '新社長の就任（　　）、伝統的だった企業の改革が急速に動き出した。',
            ['を契機にして', 'に至って', 'ともなると', 'あっての'],
            'を契機にして',
            'Sự kiện mở ra thời kỳ cải cách mới dùng 〜を契機にして.',
          ),
          fb(
            'Điền đúng tiểu từ và danh từ chữ Hán cho "lấy ~ làm bước ngoặt": その出来事（　　　　）、二国の関係は大きく変化した。',
            'を契機に',
            'N + を契機に(して) / を契機として.',
          ),
        ],
      },
    ],
  },

  75: {
    add: [
      {
        pattern: '〜ならではの',
        meaningVi: 'Đặc sắc chỉ riêng ~ mới có được (khó nơi nào sánh bằng)',
        structure: '[Danh từ] + ならではの + N / ならではだ',
        explanation:
          'Ca ngợi một nét độc đáo, giá trị hoặc sức hấp dẫn đặc biệt chỉ có thể tìm thấy duy nhất ở đối tượng N đó (người, vùng đất, mùa, thương hiệu lâu năm), hàm ý tôn vinh chất lượng.',
        examples: [
          {
            jp: 'この深い味わいは、百年続く老舗の職人ならではの技の結晶だ。',
            reading: 'このふかいあじわいは、ひゃくねんつづくしにせのしょくにんならではのわざのけっしょうだ。',
            vi: 'Hương vị sâu lắng này chính là kết tinh kỹ nghệ chỉ nghệ nhân tiệm lâu đời trăm năm mới có được.',
          },
          {
            jp: '春には桜、冬には雪景色と、四季がある日本ならではの美しさが楽しめる。',
            reading: 'はるにはさくら、ふゆにはゆきげしきと、しきがあるにほんならではのうつくしさがたのしめる。',
            vi: 'Xuân có hoa anh đào, đông có tuyết phủ, có thể thưởng thức vẻ đẹp chỉ riêng đất nước bốn mùa Nhật Bản mới có.',
          },
          {
            jp: '長年の現場経験を持つ彼女ならではの鋭い指摘だった。',
            reading: 'ながねんのげんばけいけんをもつかのじょならではのするどいしてきだった。',
            vi: 'Đó là một nhận xét sắc sảo chỉ người có kinh nghiệm thực địa lâu năm như cô ấy mới nghĩ ra được.',
          },
        ],
        exercises: [
          ch(
            '旬の食材を使った料理は、この季節（　　）の贅沢だ。',
            ['ならでは', 'に値する', 'ごとき', 'にもまして'],
            'ならでは',
            'Giá trị đặc sắc chỉ riêng mùa này mới có dùng N + ならではの + N.',
          ),
          ch(
            'この繊細な表現は、日本語を母語とする作家（　　）ものだと言えよう。',
            ['ならではの', 'に足る', 'たり得る', 'ごときの'],
            'ならではの',
            'Mang ý tích cực tôn vinh nét độc nhất vô nhị dùng ならではの.',
          ),
          fb(
            'Điền mẫu thích hợp: 京都（　　　　）落ち着いた風情を感じた。(Cảm nhận nét thanh lịch chỉ riêng Kyoto mới có)',
            'ならではの',
            'N + ならではの + N.',
          ),
        ],
      },
    ],
  },

  76: {
    add: [
      {
        pattern: '〜にして',
        meaningVi: 'Ngay cả ở cương vị / trình độ ~ mà còn... ｜ Vừa ở mốc ~ đã...',
        structure: '[Danh từ (bậc danh tiếng, tuổi tác, thời điểm)] + にして',
        explanation:
          'Mang hai sắc thái văn viết tinh tế ở N1: (1) Đứng ở cương vị hay đẳng cấp xuất sắc như N mà còn xảy ra nghịch lý bất ngờ (gần nghĩa với 〜ともあろう) hoặc nhấn mạnh chỉ bậc thầy đó mới làm nổi; (2) Chỉ cột mốc thời gian/tuổi tác đạt thành tựu sớm hoặc muộn ("mới 20 tuổi đã...", "sau lần thứ ba mới...").',
        examples: [
          {
            jp: '百戦錬磨の名将にして、この戦況には頭を抱えざるを得なかった。',
            reading: 'ひゃくせんれんまのめいしょうにして、このせんきょうにはあたまをかかえざるをえなかった。',
            vi: 'Ngay cả một danh tướng dày dạn trăm trận mà đứng trước thế trận này cũng đành phải ôm đầu bó tay.',
          },
          {
            jp: '彼女はわずか２０歳にして、国際コンクールで最高賞を受賞した。',
            reading: 'かのじょはわずか２０さいにして、こくさいコンクールでさいこうしょうをじゅしょうした。',
            vi: 'Cô ấy mới chỉ ở tuổi 20 đã giành giải thưởng cao nhất tại cuộc thi quốc tế.',
          },
          {
            jp: 'これまで何度も挑戦し、５年目にしてようやく夢を実現させた。',
            reading: 'これまでなんどもちょうせんし、５ねんめにしてようやくゆめをじつげんさせた。',
            vi: 'Sau bao lần thử thách, đến năm thứ 5 cuối cùng anh ấy mới biến ước mơ thành hiện thực.',
          },
        ],
        exercises: [
          ch(
            '長年この道を極めた彼（　　）、なお解決できない難問があるという。',
            ['にして', 'とあって', 'ばこそ', 'ならまだしも'],
            'にして',
            'Ngay cả một cao thủ kỳ cựu như anh ấy mà vẫn còn bài toán chưa giải được dùng N + にして.',
          ),
          ch(
            '３度目の挑戦（　　）、ついに難関試験の合格証書を手にした。',
            ['にして', 'とあれば', 'ともあろう', 'ならまだしも'],
            'にして',
            'Đánh dấu cột mốc đạt kết quả ở lần thứ 3 dùng ３度目の挑戦にして.',
          ),
          fb(
            'Điền đúng tiểu từ văn viết N1: 天才（　　　）犯した痛恨のミスだった。(Sai lầm đáng tiếc mà ngay cả một thiên tài cũng mắc phải)',
            'にして',
            'N + にして nhấn mạnh nghịch lý ngay cả người đẳng cấp đó cũng gặp phải.',
          ),
        ],
      },
    ],
  },

  77: {
    add: [
      {
        pattern: '〜に尽きる',
        meaningVi: 'Tất cả gói gọn lại ở ~ / Hết chỗ nói vì quá ~',
        structure: '[Danh từ / Thể thông thường + こと] + に尽きる',
        explanation:
          'Diễn tả hai sắc thái: (1) Tóm tắt nguyên nhân cốt lõi hay bản chất một vấn đề chỉ gói gọn trong một yếu tố ("tất cả thành công đều nằm ở sự kiên trì"); (2) Đẩy cảm xúc lên cực điểm khi nói với chính bản thân hoặc hoàn cảnh ("thật là tiếc nuối vô cùng", "còn gì vui sướng hơn thế").',
        examples: [
          {
            jp: '語学の上達の秘訣は、結局のところ毎日の継続に尽きると言える。',
            reading: 'ごがくのじょうたつのひけつは、けっきょくのところまいにちのけいぞくにつきるといえる。',
            vi: 'Có thể nói bí quyết giỏi ngoại ngữ rốt cuộc chỉ gói gọn ở việc duy trì đều đặn hằng ngày.',
          },
          {
            jp: '優勝を目前にして棄権せざるを得なくなったのは、残念の一言に尽きる。',
            reading: 'ゆうしょうをもくぜんにしてきけんせざるをえなくなったのは、ざんねんのひとことにつきる。',
            vi: 'Việc chức vô địch ngay trước mắt mà đành phải bỏ cuộc thật không còn từ nào diễn tả hết nỗi tiếc nuối.',
          },
          {
            jp: '大勢の仲間に囲まれて祝福されるのは、本当にありがたさに尽きる。',
            reading: 'おおぜいのなかまにかこまれてしゅくふくされるのは、ほんとうにありがたさにつきる。',
            vi: 'Được đông đảo bạn bè vây quanh chúc phúc thật sự là điều trân quý hết mực.',
          },
        ],
        exercises: [
          ch(
            '健康を守るための最善の方法は、結局「バランスの良い食事と睡眠」の二点（　　）。',
            ['に尽きる', 'ずくめだ', 'きらいがある', 'の極みだ'],
            'に尽きる',
            'Tổng kết mấu chốt cốt lõi chỉ gói gọn lại ở 2 điểm dùng 〜に尽きる.',
          ),
          ch(
            'Mẫu nào KHÔNG đi chung cấu trúc cảm xúc cực điểm tự nhiên với 名詞 + に尽きる?',
            ['贅沢を尽きる', '残念の一言に尽きる', '感謝の気持ちに尽きる', '面白さに尽きる'],
            '贅沢を尽きる',
            'Cấu trúc cố định dùng trợ từ に (に尽きる), còn 贅沢を尽くす mới dùng を.',
          ),
          fb(
            'Điền đúng động từ kết cấu: 長い旅の楽しみは、やはり現地の人との出会いに（　　　）。',
            '尽きる',
            'Danh từ + に尽きる mang nghĩa cốt lõi nằm cả ở điều đó.',
          ),
        ],
      },
    ],
  },

  78: {
    add: [
      {
        pattern: '〜（よ）うにも〜ない',
        meaningVi: 'Dù có muốn làm ~ đi nữa cũng chẳng thể nào làm được',
        structure: '[V(ý định)] + にも + [Cùng động từ V(khả năng phủ định / ない)]',
        explanation:
          'Diễn tả tình thế bế tắc: chủ thể rất muốn thực hiện hành động đó, nhưng vì hoàn cảnh khách quan trói buộc nên lực bất tòng tâm, muốn làm cũng không có cách nào thực hiện được. Hai vế thường lặp lại cùng một động từ (thay thế V khả năng phủ định).',
        examples: [
          {
            jp: 'あまりの大惨事を前に、慰めの言葉をかけようにもかけられなかった。',
            reading: 'あまりのだいさんじをまえに、なぐさめのことばをかけようにもかけられなかった。',
            vi: 'Trước thảm họa quá lớn, tôi có muốn nói lời an ủi cũng chẳng thể nào thốt nên lời.',
          },
          {
            jp: '連絡先がわからないのだから、謝ろうにも謝りようがない。',
            reading: 'れんらくさきがわからないのだから、あやまろうにもあやまりようがない。',
            vi: 'Vì không biết thông tin liên lạc nên muốn xin lỗi cũng chẳng biết làm sao để xin lỗi.',
          },
          {
            jp: '物価がこれほど上がっては、貯金しようにもできないのが現実だ。',
            reading: 'ぶっかがこれほどあがっては、ちょきんしようにもできないのがげんじつだ。',
            vi: 'Vật giá leo thang thế này thì thực tế là có muốn tiết kiệm cũng chẳng thể nào để dành nổi.',
          },
        ],
        exercises: [
          ch(
            '足が痛くて歩けないので、病院へ（　　）一人では行けない。',
            ['行こうにも', '行くべく', '行ったところで', '行くまでもなく'],
            '行こうにも',
            'Muốn đi bệnh viện nhưng không thể tự đi được dùng thể ý định 行こう + にも.',
          ),
          ch(
            'Chọn đáp án hoàn chỉnh: 鍵を家の中に閉じ込めてしまったので、部屋に（　　）。',
            ['入ろうにも入れない', '入るべくもない', '入ってしかるべきだ', '入りに堪えない'],
            '入ろうにも入れない',
            'Lặp cùng động từ: V(ý định) + にも + V(khả năng phủ định) → 入ろうにも入れない.',
          ),
          fb(
            'Điền tiếp vế sau cho 笑う: あまりにも緊張していて、笑おうにも（　　　　　）。(Muốn cười cũng chẳng cười nổi)',
            '笑えない',
            'Khả năng phủ định của 笑う là 笑えない (hoặc quá khứ 笑えなかった).',
          ),
        ],
      },
    ],
  },

  79: {
    add: [
      {
        pattern: '〜に則って（にのっとって）',
        meaningVi: 'Tuân theo đúng (quy định, truyền thống, hiến pháp, nghi lễ)',
        structure: '[Danh từ chỉ quy phạm / luật lệ / truyền thống] + に則って / に則った + N / に則り',
        explanation:
          'Diễn tả hành động tuân thủ chặt chẽ các nguyên tắc, pháp luật, truyền thống cổ xưa hoặc nghi thức chính thống đã được thiết lập từ trước. Phân biệt rõ với 〜に即して (bám sát tình hình thực tế linh hoạt ngoài hiện trường).',
        examples: [
          {
            jp: '新しい規約に則って、公正かつ透明な審査が行われた。',
            reading: 'あたらしいきやくにのっとって、こうせいかつとうめいなしんさがおこなわれた。',
            vi: 'Cuộc thẩm định công bằng và minh bạch đã được tiến hành tuân theo đúng điều lệ mới.',
          },
          {
            jp: '地域の古い伝統に則った結婚式は、厳かな雰囲気の中で執り行われた。',
            reading: 'ちいきのふるいでんとうにのっとったけっこんしきは、おごそかなふんいきのなかでとりおこなわれた。',
            vi: 'Lễ cưới cử hành theo đúng truyền thống cổ xưa của địa phương diễn ra trong không khí trang nghiêm.',
          },
          {
            jp: '法の手続きに則り、速やかに事実確認を進めてまいります。',
            reading: 'ほうのてつづきにのっとり、すみやかにじじつかくにんをすすめてまいります。',
            vi: 'Tuân thủ đúng trình tự pháp luật, chúng tôi sẽ nhanh chóng tiến hành xác minh sự việc.',
          },
        ],
        exercises: [
          ch(
            'Phân biệt cặp B79: 1) 社会の（　①　）柔軟に法律を改正する。 2) 古い慣習（　②　）儀式を行う。',
            ['実情に即して / に則って', '実情に則って / に即して', 'をよそに / にかこつけて', 'に則り / と相まって'],
            '実情に即して / に則って',
            '① Dựa sát thực tế biến đổi dùng 実情に即して; ② Tuân thủ đúng lễ nghi cổ truyền dùng に則って.',
          ),
          ch(
            '国際的な基準（　　）安全管理システムを導入する予定だ。',
            ['に則った', 'に即したの', 'をよそにの', 'にかこつけての'],
            'に則った',
            'Bổ nghĩa trực tiếp cho danh từ 安全管理システム dùng N + に則った + N.',
          ),
          fb(
            'Điền đúng cụm tuân thủ quy tắc (N1): 正当なルール（　　　　　）、代表選手を選出した。',
            'に則って',
            'Tuân theo đúng luật lệ/quy phạm dùng 〜に則って.',
          ),
        ],
      },
    ],
  },

  80: {
    add: [
      {
        pattern: '〜なくしては',
        meaningVi: 'Nếu không có ~ thì không thể (điều kiện tiên quyết tuyệt đối)',
        structure: '[Danh từ] + なくしては + [V(phủ định / bất khả năng)]',
        explanation:
          'Nhấn mạnh một điều kiện mang tính nền tảng không thể thiếu được: nếu thiếu N thì kết quả hay thành tựu ở vế sau hoàn toàn không thể thành lập hoặc tồn tại. Văn phong trang trọng, hay gặp trong diễn văn, bài luận học thuật và kinh tế (cùng hệ trang trọng với 〜なくして).',
        examples: [
          {
            jp: '地域住民の協力なくしては、この防災計画の成功はあり得ない。',
            reading: 'ちいきじゅうみんのきょうりょくなくしては、このぼうさいけいかくのせいこうはありえない。',
            vi: 'Nếu không có sự hợp tác của cư dân địa phương thì kế hoạch phòng chống thiên tai này không thể thành công được.',
          },
          {
            jp: '互いの信頼関係なくして、長期的なパートナーシップを築くことはできない。',
            reading: 'たがいのしんらいかんけいなくして、ちょうきてきなパートナーシップをきずくことはできない。',
            vi: 'Nếu thiếu lòng tin lẫn nhau thì không thể nào xây dựng quan hệ đối tác lâu dài.',
          },
          {
            jp: '地道な基礎研究なくしては、革新的な技術の誕生は望めないだろう。',
            reading: 'じみちなきそけんきゅうなくしては、かくしんてきなぎじゅつのたんじょうはのぞめないだろう。',
            vi: 'Nếu không có nghiên cứu cơ bản bền bỉ thì khó có thể mong đợi sự ra đời của công nghệ đột phá.',
          },
        ],
        exercises: [
          ch(
            '皆様からの温かいご支援（　　）、今回のプロジェクトは成り立たなかった。',
            ['なくしては', 'たりとも', 'まじき', 'んがために'],
            'なくしては',
            'Điều kiện bắt buộc không thể thiếu để dự án thành công dùng N + なくしては + phủ định.',
          ),
          ch(
            'Điểm chung về vế sau của mẫu 〜なくしては là gì?',
            [
              'Luôn kết hợp với câu phủ định hoặc bất khả năng (〜ない / 〜できない / あり得ない).',
              'Luôn dùng với câu mệnh lệnh tích cực.',
              'Chỉ dùng cho sự vật đếm được số lượng.',
              'Luôn có dạng quá khứ khẳng định.',
            ],
            'Luôn kết hợp với câu phủ định hoặc bất khả năng (〜ない / 〜できない / あり得ない).',
            '〜なくしては đòi hỏi vế sau mang nghĩa phủ định/không thể tồn tại nếu thiếu điều kiện N.',
          ),
          fb(
            'Điền đúng cấu trúc văn viết N1: 健全な道徳観（　　　　）、真の社会発展は望めない。',
            'なくしては',
            'N + なくしては đi với vế sau phủ định (望めない).',
          ),
        ],
      },
    ],
  },
};

