{
const RAW = "#1\n私|わたし|TƯ|tôi|私（わたし）は ナムです。|Tôi là Nam.|wa,desu\n|あなた||anh/chị/bạn (người Nhật ít dùng, thường gọi tên + さん)|あなたは 学生（がくせい）ですか。|Bạn là sinh viên à?|wa,desu,ka\nあの人|あのひと|NHÂN|người kia|あの 人（ひと）は 田中（たなか）さんです。|Người kia là anh Tanaka.|kore,wa,san,desu\nあの方|あのかた|PHƯƠNG|vị kia (lịch sự)|あの方（かた）は どなたですか。|Vị kia là ai ạ?|kore,wa,ka\n皆さん|みなさん|GIAI|mọi người|皆（みな）さん、おはようございます。|Chào buổi sáng mọi người.|\n先生|せんせい|TIÊN SINH|thầy/cô giáo, bác sĩ (gọi người khác)|先生（せんせい）、ありがとうございました。|Em cảm ơn thầy ạ.|\n教師|きょうし|GIÁO SƯ|giáo viên (tên nghề; khi gọi thầy cô dùng 先生（せんせい）)|私（わたし）は 教師（きょうし）じゃ ありません。|Tôi không phải giáo viên.|wa,neg\n学生|がくせい|HỌC SINH|học sinh, sinh viên (thường hiểu là sinh viên; học sinh phổ thông: 生徒（せいと）)|私（わたし）は 学生（がくせい）です。|Tôi là sinh viên.|wa,desu\n会社員|かいしゃいん|HỘI XÃ VIÊN|nhân viên công ty|私（わたし）は 会社員（かいしゃいん）です。|Tôi là nhân viên công ty.|wa,desu\n社員|しゃいん|XÃ VIÊN|nhân viên (của công ty ~)|ガス会社（がいしゃ）の 社員（しゃいん）です。|Tôi là nhân viên công ty gas.|no,desu\n銀行員|ぎんこういん|NGÂN HÀNG VIÊN|nhân viên ngân hàng|兄（あに）は 銀行員（ぎんこういん）です。|Anh trai tôi là nhân viên ngân hàng.|wa,desu\n医者|いしゃ|Y GIẢ|bác sĩ (nghề)|父（ちち）は 医者（いしゃ）です。|Bố tôi là bác sĩ.|wa,desu\n大学|だいがく|ĐẠI HỌC|trường đại học|ハノイ大学（だいがく）の 学生（がくせい）です。|Tôi là sinh viên Đại học Hà Nội.|no,desu\n病院|びょういん|BỆNH VIỆN|bệnh viện|あの 方（かた）は さくら病院（びょういん）の 医者（いしゃ）です。|Vị kia là bác sĩ của Bệnh viện Sakura.|kore,wa,no,desu\n|だれ||ai|あの 人（ひと）は だれですか。|Người kia là ai?|kore,wa,ka\n|どなた||vị nào (lịch sự của だれ)|失礼（しつれい）ですが、どなたですか。|Xin lỗi, anh/chị là ai ạ?|ka\n～歳|～さい|TUẾ|~ tuổi (30歳（さんじゅっさい）)|私（わたし）は 30歳（さんじゅっさい）です。|Tôi 30 tuổi.|wa,desu\n何歳|なんさい|HÀ TUẾ|mấy tuổi (lịch sự hơn: おいくつ)|お子（こ）さんは 何歳（なんさい）ですか。|Con anh/chị mấy tuổi?|honor,wa,ka\n|はじめまして||rất hân hạnh (lần đầu gặp)|はじめまして。ナムです。|Rất hân hạnh, tôi là Nam.|desu\nどうぞよろしくお願いします|どうぞよろしくおねがいします|NGUYỆN|rất mong được giúp đỡ|ベトナムから 来（き）ました。どうぞ よろしく お願（ねが）いします。|Tôi đến từ Việt Nam. Rất mong được giúp đỡ.|kara_made,past\n失礼ですが|しつれいですが|THẤT LỄ|xin lỗi, cho tôi hỏi|失礼（しつれい）ですが、お名前（なまえ）は？|Xin lỗi, tên anh/chị là gì ạ?|honor,wa\nお名前|おなまえ|DANH TIỀN|tên (của người khác)|「お名前（なまえ）は？」「ナムです。」|\"Anh tên gì?\" — \"Tôi là Nam.\"|honor,wa,desu\n日本|にほん|NHẬT BẢN|Nhật Bản|日本（にほん）は 初（はじ）めてです。|Đây là lần đầu tôi đến Nhật.|wa,desu\n|ベトナム||Việt Nam|ベトナムから 来（き）ました。|Tôi đến từ Việt Nam.|kara_made,past\n～人|～じん|NHÂN|người nước ~|私（わたし）は ベトナム人（じん）です。|Tôi là người Việt Nam.|wa,desu\n|～さん||anh/chị ~ (gọi người khác, không dùng cho mình)|田中（たなか）さんは 会社員（かいしゃいん）ですか。|Anh Tanaka là nhân viên công ty à?|san,wa,ka\n#2\n|これ／それ／あれ||cái này / cái đó / cái kia|それは 何（なん）ですか。|Cái đó là gì vậy?|kore,wa,ka\n|この～／その～／あの～||~ này / ~ đó / ~ kia|この 傘（かさ）は だれのですか。|Cái ô này của ai?|kore,wa,no,ka\n何|なん／なに|HÀ|cái gì (なん: 何（なん）ですか, 何（なん）の; なに: 何（なに）を, 何（なに）が)|これは 何（なん）の 本（ほん）ですか。|Đây là sách về gì?|kore,wa,no,ka\n本|ほん|BẢN|sách|これは 日本語（にほんご）の 本（ほん）です。|Đây là sách tiếng Nhật.|kore,wa,no\n辞書|じしょ|TỪ THƯ|từ điển|これは 辞書（じしょ）ですか。|Đây có phải từ điển không?|kore,wa,ka\n雑誌|ざっし|TẠP CHÍ|tạp chí|それは 車（くるま）の 雑誌（ざっし）です。|Đó là tạp chí về ô tô.|kore,wa,no\n新聞|しんぶん|TÂN VĂN|báo|あれは 今日（きょう）の 新聞（しんぶん）ですか。|Kia là báo hôm nay à?|kore,wa,no,ka\n名刺|めいし|DANH THÍCH|danh thiếp|私（わたし）の 名刺（めいし）です。どうぞ。|Đây là danh thiếp của tôi, xin mời.|no,desu\n傘|かさ|TẢN|ô, dù|この 傘（かさ）は 私（わたし）のです。|Cái ô này của tôi.|kore,wa,no\n|かばん||cặp, túi xách|その かばんは 田中（たなか）さんのです。|Cái túi đó là của anh Tanaka.|kore,wa,no,san\n鍵|かぎ|KIỆN|chìa khóa|これは 車（くるま）の 鍵（かぎ）です。|Đây là chìa khóa ô tô.|kore,wa,no\n時計|とけい|THỜI KẾ|đồng hồ|この 時計（とけい）は 日本（にほん）のです。|Chiếc đồng hồ này là của Nhật.|kore,wa,no\n携帯|けいたい|HUỀ ĐỚI|điện thoại (di động)|それは 私（わたし）の 携帯（けいたい）です。|Đó là điện thoại của tôi.|kore,wa,no\n車|くるま|XA|ô tô|あれは 会社（かいしゃ）の 車（くるま）です。|Kia là xe của công ty.|kore,wa,no\nお土産|おみやげ|THỔ SẢN|quà (mang về từ chuyến đi)|ベトナムの お土産（みやげ）です。どうぞ。|Đây là quà Việt Nam, xin mời.|no,desu\n気持ち|きもち|KHÍ TRÌ|tấm lòng, cảm xúc|ほんの 気持（きも）ちです。|Chút lòng thành thôi ạ.|desu\n|そうです||đúng vậy|「辞書（じしょ）ですか。」「はい、そうです。」|\"Từ điển à?\" — \"Vâng, đúng vậy.\"|ka\n違います|ちがいます|VI|không phải, sai rồi|「田中（たなか）さんですか。」「いいえ、違（ちが）います。」|\"Anh là Tanaka à?\" — \"Không, không phải.\"|san,ka\n|あのう||à… (mở lời ngập ngừng, lịch sự)|あのう、これ、どうぞ。|À… cái này, tặng anh.|\n|どうも ありがとう ございます||cảm ơn rất nhiều|お土産（みやげ）、どうも ありがとう ございます。|Cảm ơn anh rất nhiều vì món quà.|\nお世話になります|おせわになります|THẾ THOẠI|mong được anh/chị giúp đỡ (từ nay)|これから お世話（せわ）に なります。|Từ nay mong được anh chị giúp đỡ.|\n|こちらこそ||chính tôi mới phải (nói vậy)|「よろしく お願（ねが）いします。」「こちらこそ。」|\"Mong được giúp đỡ.\" — \"Tôi cũng vậy ạ.\"|\n#3\n|ここ／そこ／あそこ||chỗ này / chỗ đó / chỗ kia|トイレは あそこです。|Nhà vệ sinh ở đằng kia.|wa,koko\n|どこ||ở đâu|すみません、駅（えき）は どこですか。|Xin lỗi, ga ở đâu ạ?|wa,koko,ka\n|こちら||phía này, chỗ này (lịch sự)|こちらへ どうぞ。|Mời đi lối này.|koko,e\n|どちら||phía nào; ở đâu, chỗ nào (lịch sự)|会社（かいしゃ）は どちらですか。|Anh làm ở công ty nào ạ?|wa,koko,ka\nお国|おくに|QUỐC|đất nước (của người khác)|お国（くに）は どちらですか。|Anh/chị đến từ nước nào?|honor,wa,koko,ka\n会社|かいしゃ|HỘI XÃ|công ty|会社（かいしゃ）は 東京（とうきょう）です。|Công ty ở Tokyo.|wa,desu\n家|うち|GIA|nhà|家（うち）は どこですか。|Nhà anh ở đâu?|wa,koko,ka\n食堂|しょくどう|THỰC ĐƯỜNG|nhà ăn|食堂（しょくどう）は 2階（にかい）です。|Nhà ăn ở tầng 2.|wa,desu\n会議室|かいぎしつ|HỘI NGHỊ THẤT|phòng họp|会議室（かいぎしつ）は どこですか。|Phòng họp ở đâu?|wa,koko,ka\n受付|うけつけ|THỤ PHÓ|quầy lễ tân|受付（うけつけ）は 1階（いっかい）です。|Lễ tân ở tầng 1.|wa,desu\nお手洗い|おてあらい|THỦ TẨY|nhà vệ sinh (lịch sự hơn トイレ)|すみません、お手洗（てあら）いは どこですか。|Xin lỗi, nhà vệ sinh ở đâu ạ?|wa,koko,ka\n|エレベーター||thang máy|エレベーターは あちらです。|Thang máy ở phía kia.|wa,koko\n～階|～かい／～がい|GIAI|tầng ~ (3階（さんがい）)|靴（くつ）売（う）り場（ば）は 3階（さんがい）です。|Quầy giày ở tầng 3.|wa,desu\n売り場|うりば|MẠI TRƯỜNG|quầy bán hàng|ワイン売（う）り場（ば）は 地下（ちか）です。|Quầy rượu vang ở tầng hầm.|wa,desu\n電話|でんわ|ĐIỆN THOẠI|điện thoại|電話（でんわ）は どこですか。|Điện thoại ở đâu?|wa,koko,ka\n|いくら||bao nhiêu tiền|これは いくらですか。|Cái này bao nhiêu tiền?|kore,wa,ka\n～円|～えん|VIÊN|~ yên|この ペンは 100円（ひゃくえん）です。|Cây bút này 100 yên.|kore,wa\n百|ひゃく|BÁCH|trăm (300 = さんびゃく)|百（ひゃく）円（えん）ショップは どこですか。|Cửa hàng 100 yên ở đâu?|wa,koko,ka\n千|せん|THIÊN|nghìn (3000 = さんぜん)|全部（ぜんぶ）で 千（せん）円（えん）です。|Tổng cộng 1000 yên.|de,desu\n万|まん|VẠN|mười nghìn|1万円（いちまんえん）で お願（ねが）いします。|Tôi trả bằng tờ 10.000 yên.|de\n見せてください|みせてください|KIẾN|cho tôi xem|すみません、あの 時計（とけい）を 見（み）せて ください。|Xin lỗi, cho tôi xem chiếc đồng hồ kia.|kore,wo,te_kudasai\n|じゃ、これを ください||thế thì, cho tôi cái này|じゃ、これを ください。|Vậy cho tôi cái này.|kore,kudasai\n|いらっしゃいませ||xin mời quý khách (nhân viên chào)|「いらっしゃいませ。」「すみません、靴（くつ）売（う）り場（ば）は どこですか。」|\"Xin chào quý khách.\" — \"Cho hỏi quầy giày ở đâu ạ?\"|wa,koko,ka\n#4\n今|いま|KIM|bây giờ|今（いま） 何時（なんじ）ですか。|Bây giờ là mấy giờ?|ka\n～時|～じ|THỜI|~ giờ (4時（よじ）, 9時（くじ）)|今（いま） 9時（くじ）です。|Bây giờ là 9 giờ.|desu\n～分|～ふん／～ぷん|PHÂN|~ phút (5分（ごふん）, 10分（じゅっぷん）)|今（いま） 4時（よじ）10分（じゅっぷん）です。|Bây giờ là 4 giờ 10 phút.|desu\n半|はん|BÁN|rưỡi|会議（かいぎ）は 2時半（にじはん）からです。|Cuộc họp bắt đầu từ 2 giờ rưỡi.|wa,kara_made\n午前|ごぜん|NGỌ TIỀN|buổi sáng, sáng (AM: từ nửa đêm đến trưa; 午前（ごぜん）2時（にじ） = 2 giờ sáng)|午前（ごぜん） 10時（じゅうじ）です。|10 giờ sáng.|desu\n午後|ごご|NGỌ HẬU|buổi chiều/tối (PM: từ trưa đến nửa đêm; 午後（ごご）9時（くじ） = 9 giờ tối)|午後（ごご） 3時（さんじ）に 来（き）ます。|3 giờ chiều tôi sẽ đến.|ni_time,masu\n起きます|おきます|KHỞI|thức dậy|毎朝（まいあさ） 6時（ろくじ）に 起（お）きます。|Sáng nào tôi cũng dậy lúc 6 giờ.|ni_time,masu\n寝ます|ねます|TẨM|đi ngủ|毎晩（まいばん） 11時（じゅういちじ）に 寝（ね）ます。|Tối nào tôi cũng ngủ lúc 11 giờ.|ni_time,masu\n働きます|はたらきます|ĐỘNG|làm việc|9時（くじ）から 6時（ろくじ）まで 働（はたら）きます。|Tôi làm việc từ 9 giờ đến 6 giờ.|kara_made,masu\n休みます|やすみます|HƯU|nghỉ|日曜日（にちようび）は 休（やす）みます。|Chủ Nhật tôi nghỉ.|wa,masu\n勉強します|べんきょうします|MIỄN CƯỜNG|học|毎晩（まいばん） 勉強（べんきょう）します。|Tối nào tôi cũng học.|masu\n終わります|おわります|CHUNG|kết thúc|仕事（しごと）は 6時（ろくじ）に 終（お）わります。|Công việc kết thúc lúc 6 giờ.|wa,ni_time,masu\n朝|あさ|TRIỀU|buổi sáng|朝（あさ）は 6時（ろくじ）に 起（お）きます。|Buổi sáng tôi dậy lúc 6 giờ.|wa,ni_time,masu\n昼|ひる|TRÚ|buổi trưa|昼休（ひるやす）みは 12時（じゅうにじ）からです。|Giờ nghỉ trưa từ 12 giờ.|wa,kara_made\n晩|ばん|VÃN|buổi tối|今晩（こんばん）は 働（はたら）きません。|Tối nay tôi không làm việc.|wa,masu\n今日|きょう|KIM NHẬT|hôm nay|今日（きょう）は 何曜日（なんようび）ですか。|Hôm nay là thứ mấy?|wa,ka\n明日|あした|MINH NHẬT|ngày mai|明日（あした）は 休（やす）みです。|Ngày mai là ngày nghỉ.|wa,desu\n昨日|きのう|TẠC NHẬT|hôm qua|昨日（きのう）は 働（はたら）きましたか。|Hôm qua anh có đi làm không?|wa,past,ka\n毎日|まいにち|MỖI NHẬT|mỗi ngày|毎日（まいにち） 8時（はちじ）から 働（はたら）きます。|Ngày nào tôi cũng làm việc từ 8 giờ.|kara_made,masu\n休み|やすみ|HƯU|ngày nghỉ|休（やす）みは 何曜日（なんようび）ですか。|Ngày nghỉ là thứ mấy?|wa,ka\n月曜日|げつようび|NGUYỆT DIỆU NHẬT|thứ Hai|月曜日（げつようび）から 働（はたら）きます。|Từ thứ Hai tôi đi làm.|kara_made,masu\n火曜日|かようび|HỎA DIỆU NHẬT|thứ Ba|火曜日（かようび）は 何時（なんじ）まで 働（はたら）きますか。|Thứ Ba anh làm đến mấy giờ?|wa,kara_made,masu,ka\n水曜日|すいようび|THỦY DIỆU NHẬT|thứ Tư|水曜日（すいようび）は 休（やす）みです。|Thứ Tư nghỉ.|wa,desu\n木曜日|もくようび|MỘC DIỆU NHẬT|thứ Năm|木曜日（もくようび）に 来（き）ます。|Thứ Năm tôi sẽ đến.|ni_time,masu\n金曜日|きんようび|KIM DIỆU NHẬT|thứ Sáu|金曜日（きんようび）は 5時（ごじ）まで 働（はたら）きます。|Thứ Sáu tôi làm đến 5 giờ.|wa,kara_made,masu\n土曜日|どようび|THỔ DIỆU NHẬT|thứ Bảy|土曜日（どようび）も 働（はたら）きます。|Thứ Bảy tôi cũng làm việc.|mo,masu\n日曜日|にちようび|NHẬT DIỆU NHẬT|Chủ Nhật|日曜日（にちようび）は どうですか。|Chủ Nhật thì sao?|wa,dou,ka\n|～から ～まで||từ ~ đến ~|銀行（ぎんこう）は 9時（くじ）から 3時（さんじ）までです。|Ngân hàng mở từ 9 giờ đến 3 giờ.|wa,kara_made\n大変ですね|たいへんですね|ĐẠI BIẾN|vất vả nhỉ (đồng cảm)|「毎日（まいにち） 10時（じゅうじ）まで 働（はたら）きます。」「大変（たいへん）ですね。」|\"Ngày nào tôi cũng làm đến 10 giờ.\" — \"Vất vả nhỉ.\"|kara_made,adj,neyo\n番号|ばんごう|PHIÊN HIỆU|số (điện thoại, phòng…)|電話（でんわ）番号（ばんごう）は 何番（なんばん）ですか。|Số điện thoại của anh là bao nhiêu?|wa,ka\n#5\n行きます|いきます|HÀNH|đi|明日（あした） 大阪（おおさか）へ 行（い）きます。|Ngày mai tôi đi Osaka.|e,masu\n来ます|きます|LAI|đến|田中（たなか）さんは 来週（らいしゅう） 来（き）ます。|Anh Tanaka tuần sau sẽ đến.|wa,san,masu\n帰ります|かえります|QUY|về|何時（なんじ）に 家（うち）へ 帰（かえ）りますか。|Mấy giờ anh về nhà?|ni_time,e,ka\n駅|えき|DỊCH|nhà ga|駅（えき）まで 歩（ある）いて 10分（じゅっぷん）です。|Đi bộ đến ga mất 10 phút.|kara_made,desu\n電車|でんしゃ|ĐIỆN XA|tàu điện|電車（でんしゃ）で 会社（かいしゃ）へ 行（い）きます。|Tôi đi tàu điện đến công ty.|de,e\n地下鉄|ちかてつ|ĐỊA HẠ THIẾT|tàu điện ngầm|地下鉄（ちかてつ）で 行（い）きます。|Tôi đi bằng tàu điện ngầm.|de,masu\n新幹線|しんかんせん|TÂN CÁN TUYẾN|tàu cao tốc Shinkansen|新幹線（しんかんせん）で 京都（きょうと）へ 行（い）きました。|Tôi đã đi Kyoto bằng Shinkansen.|de,e,past\n|バス||xe buýt|バスで 駅（えき）へ 行（い）きます。|Tôi đi xe buýt đến ga.|de,e\n|タクシー||taxi|タクシーで 帰（かえ）ります。|Tôi về bằng taxi.|de\n飛行機|ひこうき|PHI HÀNH CƠ|máy bay|飛行機（ひこうき）で ベトナムへ 帰（かえ）ります。|Tôi về Việt Nam bằng máy bay.|de,e\n歩いて|あるいて|BỘ|đi bộ|歩（ある）いて 帰（かえ）ります。|Tôi đi bộ về.|masu\n友達|ともだち|HỮU ĐẠT|bạn bè|友達（ともだち）と 大阪（おおさか）へ 行（い）きます。|Tôi đi Osaka với bạn.|to,e,masu\n家族|かぞく|GIA TỘC|gia đình|家族（かぞく）と 日本（にほん）へ 来（き）ました。|Tôi đã đến Nhật cùng gia đình.|to,e,past\n一人で|ひとりで|NHẤT NHÂN|một mình|一人（ひとり）で 行（い）きます。|Tôi đi một mình.|masu\n先週|せんしゅう|TIÊN CHU|tuần trước|先週（せんしゅう） 東京（とうきょう）へ 行（い）きました。|Tuần trước tôi đã đi Tokyo.|e,past\n来週|らいしゅう|LAI CHU|tuần sau|来週（らいしゅう）の 月曜日（げつようび）に 来（き）ます。|Thứ Hai tuần sau tôi sẽ đến.|no,ni_time\n来月|らいげつ|LAI NGUYỆT|tháng sau|来月（らいげつ） 国（くに）へ 帰（かえ）ります。|Tháng sau tôi về nước.|e\n来年|らいねん|LAI NIÊN|năm sau|来年（らいねん） 日本（にほん）へ 行（い）きます。|Năm sau tôi sẽ đi Nhật.|e\n誕生日|たんじょうび|ĐẢN SINH NHẬT|sinh nhật|「誕生日（たんじょうび）は いつですか。」「4月（しがつ）8日（ようか）です。」|\"Sinh nhật anh là khi nào?\" — \"Ngày 8 tháng 4.\"|wa,ka,desu\n|いつ||khi nào|いつ 日本（にほん）へ 来（き）ましたか。|Anh đến Nhật khi nào?|e,past,ka\n～番線|～ばんせん|PHIÊN TUYẾN|đường ray / sân ga số ~|大阪（おおさか）行（ゆ）きは 何番線（なんばんせん）ですか。|Tàu đi Osaka ở đường ray số mấy?|wa,ka\n次の|つぎの|THỨ|~ tiếp theo|次（つぎ）の 電車（でんしゃ）は 何時（なんじ）ですか。|Chuyến tàu tiếp theo lúc mấy giờ?|no,wa,ka\n普通|ふつう|PHỔ THÔNG|tàu thường (dừng mọi ga); bình thường|この 電車（でんしゃ）は 普通（ふつう）ですか。|Tàu này là tàu thường phải không?|kore,wa,ka\n|どういたしまして||không có gì|「ありがとう ございました。」「どういたしまして。」|\"Cảm ơn anh.\" — \"Không có gì.\"|\n#6\n食べます|たべます|THỰC|ăn|毎朝（まいあさ） パンを 食（た）べます。|Sáng nào tôi cũng ăn bánh mì.|wo\n飲みます|のみます|ẨM|uống|何（なに）を 飲（の）みますか。|Anh uống gì?|wo,ka\n吸います|すいます|HẤP|hút (thuốc)|「たばこを 吸（す）いますか。」「いいえ、吸（す）いません。」|\"Anh có hút thuốc không?\" — \"Không, tôi không hút.\"|wo,ka\n見ます|みます|KIẾN|xem, nhìn|週末（しゅうまつ）は 映画（えいが）を 見（み）ます。|Cuối tuần tôi xem phim.|wa,wo\n聞きます|ききます|VĂN|nghe; hỏi|毎朝（まいあさ） 日本（にほん）の 音楽（おんがく）を 聞（き）きます。|Sáng nào tôi cũng nghe nhạc Nhật.|no,wo\n読みます|よみます|ĐỘC|đọc|電車（でんしゃ）で 本（ほん）を 読（よ）みます。|Tôi đọc sách trên tàu.|de,wo\n書きます|かきます|THƯ|viết|毎日（まいにち） メールを 書（か）きます。|Ngày nào tôi cũng viết email.|wo\n買います|かいます|MÃI|mua|コンビニで 水（みず）を 買（か）います。|Tôi mua nước ở cửa hàng tiện lợi.|de,wo\n撮ります|とります|TOÁT|chụp (ảnh)|ここで 写真（しゃしん）を 撮（と）りましょう。|Chụp ảnh ở đây đi.|koko,de,wo,mashou\n会います|あいます|HỘI|gặp|駅（えき）で 友達（ともだち）に 会（あ）います。|Tôi gặp bạn ở ga.|de,ni_person\n|します||làm, chơi|週末（しゅうまつ）、テニスを しませんか。|Cuối tuần chơi tennis không?|wo,masenka\nご飯|ごはん|PHẠN|cơm; bữa ăn|毎朝（まいあさ） ご飯（はん）を 食（た）べます。|Sáng nào tôi cũng ăn cơm.|wo,masu\n昼ご飯|ひるごはん|TRÚ PHẠN|cơm trưa|いっしょに 昼（ひる）ご飯（はん）を 食（た）べませんか。|Cùng đi ăn trưa không?|wo,masenka\n卵|たまご|NOÃN|trứng|毎朝（まいあさ） 卵（たまご）を 食（た）べます。|Sáng nào tôi cũng ăn trứng.|wo\n肉|にく|NHỤC|thịt|肉（にく）は 食（た）べません。|Tôi không ăn thịt.|wa,masu\n魚|さかな|NGƯ|cá|毎日（まいにち） 魚（さかな）を 食（た）べます。|Ngày nào tôi cũng ăn cá.|wo,masu\n野菜|やさい|DÃ THÁI|rau|毎日（まいにち） 野菜（やさい）を 食（た）べます。|Ngày nào tôi cũng ăn rau.|wo\n果物|くだもの|QUẢ VẬT|trái cây|店（みせ）で 果物（くだもの）を 買（か）います。|Tôi mua trái cây ở cửa hàng.|de,wo,masu\n水|みず|THỦY|nước|水（みず）を ください。|Cho tôi nước.|kudasai\nお茶|おちゃ|TRÀ|trà|お茶（ちゃ）を どうぞ。|Mời anh dùng trà.|wo\n|コーヒー||cà phê|コーヒーは いかがですか。|Anh dùng cà phê nhé?|wa,ka\n|ビール||bia|とりあえず ビール ください。|Trước mắt cứ cho bia đã. (câu cửa miệng ở quán nhậu)|kudasai\nお酒|おさけ|TỬU|rượu; rượu sake|お酒（さけ）は 飲（の）みますか。|Anh có uống rượu không?|wa,ka\n映画|えいが|ÁNH HỌA|phim|いっしょに 映画（えいが）を 見（み）ませんか。|Cùng đi xem phim không?|wo,masenka\n写真|しゃしん|TẢ CHÂN|ảnh|みんなで 写真（しゃしん）を 撮（と）りましょう。|Cả nhóm cùng chụp ảnh nào.|de,wo,mashou\n店|みせ|ĐIẾM|cửa hàng, quán|あの 店（みせ）で 昼（ひる）ご飯（はん）を 食（た）べます。|Tôi ăn trưa ở quán kia.|kore,de,wo,masu\n|いっしょに||cùng nhau|いっしょに 帰（かえ）りませんか。|Cùng về không?|masenka\n|ちょっと||một chút; (từ chối) hơi…|「今晩（こんばん）、いっしょに ビールを 飲（の）みませんか。」「今晩（こんばん）は ちょっと…。」|\"Tối nay cùng uống bia không?\" — \"Tối nay thì hơi…\"|wo,masenka,wa,chotto\n|いつも||lúc nào cũng|いつも 駅（えき）で コーヒーを 買（か）います。|Tôi lúc nào cũng mua cà phê ở ga.|de,wo\n時々|ときどき|THỜI THỜI|thỉnh thoảng|時々（ときどき） 料理（りょうり）を します。|Thỉnh thoảng tôi nấu ăn.|wo\n|それから||sau đó|朝（あさ）ご飯（はん）を 食（た）べます。それから 会社（かいしゃ）へ 行（い）きます。|Tôi ăn sáng. Sau đó đi làm.|wo,e\n|いいですね||hay đấy, được đấy|「いっしょに 行（い）きませんか。」「いいですね。」|\"Cùng đi không?\" — \"Được đấy.\"|masenka,adj,neyo\n|わかりました||tôi hiểu rồi / được ạ|「明日（あした）は 9時（くじ）からです。」「わかりました。」|\"Ngày mai bắt đầu từ 9 giờ.\" — \"Tôi hiểu rồi.\"|wa,kara_made,past\nまた今度|またこんど|KIM ĐỘ|để lần sau nhé|じゃ、また 今度（こんど）。|Vậy để lần sau nhé.|\n#7\n切ります|きります|THIẾT|cắt|はさみで 紙（かみ）を 切（き）ります。|Cắt giấy bằng kéo.|de,wo\n送ります|おくります|TỐNG|gửi|家族（かぞく）に メールを 送（おく）ります。|Tôi gửi email cho gia đình.|ni_person,wo\n|あげます||cho, tặng|友達（ともだち）に 花（はな）を あげました。|Tôi đã tặng hoa cho bạn.|ni_person,wo,past\n|もらいます||nhận|田中（たなか）さんに お土産（みやげ）を もらいました。|Tôi nhận quà từ anh Tanaka.|ni_person,wo,past\n貸します|かします|THẢI|cho mượn|田中（たなか）さんに 傘（かさ）を 貸（か）しました。|Tôi đã cho anh Tanaka mượn ô.|ni_person,wo,past\n借ります|かります|TÁ|mượn|友達（ともだち）に 本（ほん）を 借（か）りました。|Tôi đã mượn sách của bạn.|ni_person,wo,past\n教えます|おしえます|GIÁO|dạy; chỉ (cho)|田中（たなか）さんに ベトナム語（ご）を 教（おし）えます。|Tôi dạy tiếng Việt cho anh Tanaka.|ni_person,wo\n習います|ならいます|TẬP|học (từ ai đó)|田中（たなか）さんに 日本語（にほんご）を 習（なら）います。|Tôi học tiếng Nhật từ anh Tanaka.|ni_person,wo\n|かけます||gọi (điện thoại)|毎晩（まいばん） 家族（かぞく）に 電話（でんわ）を かけます。|Tối nào tôi cũng gọi điện cho gia đình.|ni_person,wo\n花|はな|HOA|hoa|誕生日（たんじょうび）に 花（はな）を もらいました。|Tôi được tặng hoa vào ngày sinh nhật.|ni_time,wo,past\n|プレゼント||quà tặng|これ、プレゼントです。どうぞ。|Đây là quà, tặng anh.|desu\n荷物|にもつ|HÀ VẬT|hành lý, đồ đạc, bưu kiện|国（くに）へ 荷物（にもつ）を 送（おく）ります。|Tôi gửi đồ về nước.|e,wo\nお金|おかね|KIM|tiền|友達（ともだち）に お金（かね）を 貸（か）しました。|Tôi đã cho bạn mượn tiền.|ni_person,wo,past\n切符|きっぷ|THIẾT PHÙ|vé (tàu, xe)|駅（えき）で 切符（きっぷ）を 買（か）います。|Tôi mua vé ở ga.|de,wo\n父|ちち|PHỤ|bố (của mình)|父（ちち）に 時計（とけい）を もらいました。|Tôi được bố tặng đồng hồ.|ni_person,wo,past\n母|はは|MẪU|mẹ (của mình)|母（はは）に 電話（でんわ）を かけます。|Tôi gọi điện cho mẹ.|ni_person,wo\nお父さん|おとうさん|PHỤ|bố (của người khác; cũng dùng khi gọi bố mình)|お父（とう）さんは お元気（げんき）ですか。|Bố anh có khỏe không?|honor,wa,ka\nお母さん|おかあさん|MẪU|mẹ (của người khác; cũng dùng khi gọi mẹ mình)|お母（かあ）さんに よろしく。|Cho tôi gửi lời hỏi thăm mẹ anh nhé.|\n|もう||đã… rồi|もう 昼（ひる）ご飯（はん）を 食（た）べましたか。|Anh ăn trưa chưa?|mou,wo,past,ka\n|まだ||chưa|「もう 送（おく）りましたか。」「いいえ、まだです。」|\"Anh gửi chưa?\" — \"Chưa ạ.\"|mou,past,ka\n|いらっしゃい||chào mừng (đón khách đến nhà)|いらっしゃい。どうぞ お上（あ）がり ください。|Chào mừng, mời anh vào nhà.|\n失礼します|しつれいします|THẤT LỄ|xin phép (khi vào/ra phòng, cúp máy)|失礼（しつれい）します。|Tôi xin phép ạ.|\n|いかがですか||anh/chị dùng… nhé? (mời lịch sự)|お茶（ちゃ）は いかがですか。|Anh dùng trà nhé?|wa,ka\n|いただきます||xin phép ăn (nói trước bữa)|いただきます！|Xin phép dùng bữa ạ (nói trước khi ăn).|\n|ごちそうさまでした||cảm ơn vì bữa ăn|ごちそうさまでした。どうも ありがとう ございました。|Cảm ơn anh/chị vì bữa ăn ạ.|past\n～語|～ご|NGỮ|tiếng ~|「Cảm ơn」は 日本語（にほんご）で 何（なん）ですか。|\"Cảm ơn\" tiếng Nhật nói thế nào?|de,wa,ka\n#8\n|きれい［な］||đẹp; sạch|この 公園（こうえん）は きれいですね。|Công viên này đẹp nhỉ.|kore,wa,adj,neyo\n静か［な］|しずか|TĨNH|yên tĩnh|静（しず）かな 町（まち）です。|Đây là một thị trấn yên tĩnh.|adj\n|にぎやか［な］||náo nhiệt, đông vui|ハノイは にぎやかな 町（まち）です。|Hà Nội là thành phố náo nhiệt.|wa,adj\n有名［な］|ゆうめい|HỮU DANH|nổi tiếng|ここは 有名（ゆうめい）な お寺（てら）です。|Đây là ngôi chùa nổi tiếng.|koko,wa,adj\n親切［な］|しんせつ|THÂN THIẾT|tốt bụng|日本（にほん）の 人（ひと）は 親切（しんせつ）です。|Người Nhật tốt bụng.|no,wa,adj\n元気［な］|げんき|NGUYÊN KHÍ|khỏe, có sức sống|お元気（げんき）ですか。|Anh có khỏe không?|honor,ka\n暇［な］|ひま|HẠ|rảnh|今週（こんしゅう）の 土曜日（どようび）、暇（ひま）ですか。|Thứ Bảy tuần này anh rảnh không?|no,adj,ka\n便利［な］|べんり|TIỆN LỢI|tiện lợi|コンビニは 便利（べんり）です。|Cửa hàng tiện lợi rất tiện.|wa,adj\n大きい|おおきい|ĐẠI|to, lớn|大（おお）きい 会社（かいしゃ）ですね。|Công ty lớn nhỉ.|adj,neyo\n小さい|ちいさい|TIỂU|nhỏ|小（ちい）さい 店（みせ）ですが、おいしいです。|Quán nhỏ nhưng ngon.|adj,gabut\n新しい|あたらしい|TÂN|mới|新（あたら）しい 携帯（けいたい）ですね。|Điện thoại mới nhỉ.|adj,neyo\n古い|ふるい|CỔ|cũ|この 車（くるま）は 古（ふる）いです。|Chiếc xe này cũ.|kore,wa,adj\n|いい（よい）||tốt|いい 天気（てんき）ですね。|Trời đẹp nhỉ.|adj,neyo\n悪い|わるい|ÁC|xấu, tệ|今日（きょう）は 天気（てんき）が 悪（わる）いです。|Hôm nay trời xấu.|wa,ga_subj,adj\n暑い|あつい|THỬ|nóng (thời tiết)|今日（きょう）は 暑（あつ）いですね。|Hôm nay nóng nhỉ.|wa,adj,neyo\n寒い|さむい|HÀN|lạnh (thời tiết)|東京（とうきょう）の 冬（ふゆ）は 寒（さむ）いです。|Mùa đông Tokyo lạnh.|no,wa,adj\n難しい|むずかしい|NAN|khó|日本語（にほんご）は 難（むずか）しいですが、おもしろいです。|Tiếng Nhật khó nhưng thú vị.|wa,adj,gabut\n易しい|やさしい|DỊ|dễ|この 本（ほん）は 易（やさ）しいです。|Cuốn sách này dễ.|kore,wa,adj\n高い|たかい|CAO|đắt; cao|東京（とうきょう）の ホテルは 高（たか）いです。|Khách sạn ở Tokyo đắt.|no,wa,adj\n安い|やすい|AN|rẻ|この 店（みせ）は 安（やす）いです。|Quán này rẻ.|kore,wa,adj\n忙しい|いそがしい|MANG|bận|今週（こんしゅう）は 忙（いそが）しいです。|Tuần này tôi bận.|wa,adj\n楽しい|たのしい|LẠC|vui|日本（にほん）の 生活（せいかつ）は 楽（たの）しいです。|Cuộc sống ở Nhật vui.|no,wa,adj\n|おいしい||ngon|この ラーメンは おいしいですね。|Món ramen này ngon nhỉ.|kore,wa,adj,neyo\n|とても||rất|とても おいしいです。|Rất ngon.|adv,adj\n|あまり～ない||không… lắm|あまり 高（たか）くないです。|Không đắt lắm.|adv,adj\n|どう||thế nào|日本（にほん）の 生活（せいかつ）は どうですか。|Cuộc sống ở Nhật thế nào?|no,wa,dou,ka\n|どんな～||~ như thế nào|ハノイは どんな 町（まち）ですか。|Hà Nội là thành phố như thế nào?|wa,dou,ka\n|そして||và, hơn nữa|安（やす）いです。そして おいしいです。|Rẻ. Mà lại ngon nữa.|adj\n仕事|しごと|SĨ SỰ|công việc|仕事（しごと）は どうですか。|Công việc thế nào?|wa,dou,ka\n生活|せいかつ|SINH HOẠT|cuộc sống, sinh hoạt|東京（とうきょう）の 生活（せいかつ）は 便利（べんり）です。|Cuộc sống ở Tokyo tiện lợi.|no,wa,adj\nそろそろ失礼します|そろそろしつれいします|THẤT LỄ|đã đến lúc tôi xin phép về|あ、もう 9時（くじ）ですね。そろそろ 失礼（しつれい）します。|Ồ, 9 giờ rồi. Tôi xin phép về ạ.|neyo\n|また いらっしゃって ください||lần sau lại đến chơi nhé|また いらっしゃって ください。|Lần sau lại đến chơi nhé.|\n#9\n|わかります||hiểu|日本語（にほんご）が わかりますか。|Anh hiểu tiếng Nhật không?|ga_obj,ka\n|あります||có (sở hữu, có việc)|今日（きょう）は 会議（かいぎ）が あります。|Hôm nay có cuộc họp.|wa,ga_obj\n好き［な］|すき|HẢO|thích|日本（にほん）の 料理（りょうり）が 好（す）きです。|Tôi thích món Nhật.|no,ga_obj\n嫌い［な］|きらい|HIỀM|ghét (nói thẳng, khá mạnh; mềm hơn: 苦手（にがて）)|「納豆（なっとう）は 嫌（きら）いですか。」「ちょっと 苦手（にがて）です。」|\"Anh ghét natto à?\" — \"Tôi không ăn được lắm.\"|wa,ka\n上手［な］|じょうず|THƯỢNG THỦ|giỏi (khen người khác)|「日本語（にほんご）、上手（じょうず）ですね。」「いいえ、まだまだです。」|\"Tiếng Nhật anh giỏi quá.\" — \"Không, tôi còn kém lắm.\"|adj,neyo\n下手［な］|へた|HẠ THỦ|kém, dở|私（わたし）は 歌（うた）が 下手（へた）です。|Tôi hát dở.|wa,ga_obj\n料理|りょうり|LIỆU LÝ|món ăn; nấu ăn|ベトナム料理（りょうり）は 好（す）きですか。|Anh có thích món Việt không?|wa,ka\n飲み物|のみもの|ẨM VẬT|đồ uống|飲（の）み物（もの）は 何（なに）が いいですか。|Anh muốn uống gì?|wa,ga_subj,ka\n歌|うた|CA|bài hát|日本（にほん）の 歌（うた）が 好（す）きです。|Tôi thích bài hát Nhật.|no,ga_obj\n音楽|おんがく|ÂM NHẠC|âm nhạc|どんな 音楽（おんがく）が 好（す）きですか。|Anh thích loại nhạc nào?|dou,ga_obj,ka\n絵|え|HỘI|tranh|絵（え）が 上手（じょうず）ですね。|Anh vẽ đẹp nhỉ.|ga_obj,neyo\n漢字|かんじ|HÁN TỰ|chữ Hán|漢字（かんじ）が 少（すこ）し わかります。|Tôi hiểu một chút chữ Hán.|ga_obj\n時間|じかん|THỜI GIAN|thời gian|今日（きょう）は 時間（じかん）が ありません。|Hôm nay tôi không có thời gian.|wa,ga_obj\n用事|ようじ|DỤNG SỰ|việc riêng, việc bận|すみません、ちょっと 用事（ようじ）が あります。|Xin lỗi, tôi có chút việc bận.|ga_obj\n約束|やくそく|ƯỚC THÚC|cuộc hẹn, lời hứa|今晩（こんばん）は 友達（ともだち）と 約束（やくそく）が あります。|Tối nay tôi có hẹn với bạn.|wa,to,ga_obj\nご主人|ごしゅじん|CHỦ NHÂN|chồng (của người khác)|ご主人（しゅじん）は お元気（げんき）ですか。|Chồng chị có khỏe không?|honor,wa,ka\n夫|おっと|PHU|chồng (của mình)|夫（おっと）は 会社員（かいしゃいん）です。|Chồng tôi là nhân viên công ty.|wa,desu\n奥さん|おくさん|ÁO|vợ (của người khác)|奥（おく）さんは 日本人（にほんじん）ですか。|Vợ anh là người Nhật à?|wa,ka\n妻|つま|THÊ|vợ (của mình)|妻（つま）は 料理（りょうり）が 上手（じょうず）です。|Vợ tôi nấu ăn giỏi.|wa,ga_obj\n子ども|こども|TỬ|con, trẻ con|これは 子（こ）どもの かばんです。|Đây là cặp trẻ em.|kore,wa,no,desu\n|よく||rõ; thường xuyên|よく わかります。|Tôi hiểu rõ.|adv\n|だいたい||đại khái, gần như|だいたい わかります。|Tôi hiểu đại khái.|adv\n|たくさん||nhiều|仕事（しごと）が たくさん あります。|Tôi có nhiều việc.|ga_obj,adv\n少し|すこし|THIỂU|một chút|日本語（にほんご）が 少（すこ）し わかります。|Tôi hiểu một chút tiếng Nhật.|ga_obj,adv\n全然|ぜんぜん|TOÀN NHIÊN|hoàn toàn (không)|お酒（さけ）は 全然（ぜんぜん） 飲（の）みません。|Tôi hoàn toàn không uống rượu.|wa,adv,masu\n早く|はやく|TẢO|sớm (thời điểm); nhanh lên — \"tốc độ nhanh\" viết 速（はや）く|今日（きょう）は 早（はや）く 帰（かえ）ります。|Hôm nay tôi về sớm.|wa\n|どうして||tại sao|どうして 来（き）ませんでしたか。|Tại sao anh không đến?|past,ka\n|～から||vì ~|用事（ようじ）が ありますから、早（はや）く 帰（かえ）ります。|Vì có việc nên tôi về sớm.|reason,ga_obj\n残念です|ざんねんです|TÀN NIỆM|tiếc quá|「明日（あした）は ちょっと…。」「そうですか。残念（ざんねん）です。」|\"Mai thì hơi…\" — \"Vậy à, tiếc quá.\"|chotto,wa\n|だめですか||không được à?|日曜日（にちようび）は だめですか。|Chủ Nhật không được à?|wa,ka\n#10\n|あります||có (đồ vật, cây cối)|駅（えき）の 前（まえ）に 銀行（ぎんこう）が あります。|Trước ga có ngân hàng.|no,aru\n|います||có, ở (người, động vật)|あそこに 田中（たなか）さんが います。|Anh Tanaka ở đằng kia.|koko,aru,san\n|いろいろ［な］||nhiều loại|コンビニには いろいろな 物（もの）が あります。|Ở cửa hàng tiện lợi có đủ thứ.|aru,adj\n男の人|おとこのひと|NAM NHÂN|người đàn ông|あの 男（おとこ）の 人（ひと）は だれですか。|Người đàn ông kia là ai?|kore,wa,ka\n女の人|おんなのひと|NỮ NHÂN|người phụ nữ|受付（うけつけ）に 女（おんな）の 人（ひと）が います。|Ở lễ tân có một người phụ nữ.|aru\n犬|いぬ|KHUYỂN|chó|公園（こうえん）に 犬（いぬ）が います。|Ở công viên có con chó.|aru\n猫|ねこ|MIÊU|mèo|ベッドの 上（うえ）に 猫（ねこ）が います。|Trên giường có con mèo.|no,aru\n物|もの|VẬT|đồ vật|これは 日本（にほん）の 物（もの）ですか。|Đây là đồ của Nhật à?|kore,no,wa,ka\n箱|はこ|TƯƠNG|hộp|箱（はこ）の 中（なか）に 何（なに）が ありますか。|Trong hộp có gì?|no,aru,ka\n冷蔵庫|れいぞうこ|LÃNH TÀNG KHỐ|tủ lạnh|冷蔵庫（れいぞうこ）に ビールが あります。|Trong tủ lạnh có bia.|aru\n窓|まど|SONG|cửa sổ|窓（まど）の 近（ちか）くに 机（つくえ）が あります。|Gần cửa sổ có cái bàn.|no,aru\n|ビル||tòa nhà|あの ビルの 中（なか）に 銀行（ぎんこう）が あります。|Trong tòa nhà kia có ngân hàng.|kore,no,aru\n公園|こうえん|CÔNG VIÊN|công viên|駅（えき）の 近（ちか）くに 公園（こうえん）が あります。|Gần ga có công viên.|no,aru\n喫茶店|きっさてん|KHIẾT TRÀ ĐIẾM|quán cà phê|あの 喫茶店（きっさてん）で 会（あ）いましょう。|Gặp nhau ở quán cà phê kia nhé.|kore,de,mashou\n本屋|ほんや|BẢN ỐC|hiệu sách|本屋（ほんや）は どこに ありますか。|Hiệu sách ở đâu?|wa,aru,ka\n|コンビニ||cửa hàng tiện lợi|この 近（ちか）くに コンビニが ありますか。|Gần đây có cửa hàng tiện lợi không?|kore,aru,ka\n乗り場|のりば|THỪA TRƯỜNG|bến, chỗ lên xe|タクシー乗（の）り場（ば）は どこですか。|Bến taxi ở đâu?|wa,koko,ka\n上|うえ|THƯỢNG|trên|机（つくえ）の 上（うえ）に 鍵（かぎ）が あります。|Trên bàn có chìa khóa.|no,aru\n下|した|HẠ|dưới|いすの 下（した）に かばんが あります。|Dưới ghế có túi.|no,aru\n前|まえ|TIỀN|trước|駅（えき）の 前（まえ）に 交番（こうばん）が あります。|Trước ga có bốt cảnh sát.|no,aru\n後ろ|うしろ|HẬU|sau, phía sau|ドアの 後（うし）ろに だれが いますか。|Sau cánh cửa có ai vậy?|no,aru,ka\n右|みぎ|HỮU|bên phải|銀行（ぎんこう）は 郵便局（ゆうびんきょく）の 右（みぎ）です。|Ngân hàng ở bên phải bưu điện.|wa,no,desu\n左|ひだり|TẢ|bên trái|トイレは 左（ひだり）です。|Nhà vệ sinh ở bên trái.|wa,desu\n中|なか|TRUNG|trong|かばんの 中（なか）に 何（なに）が ありますか。|Trong túi có gì?|no,aru,ka\n外|そと|NGOẠI|ngoài|外（そと）は 寒（さむ）いですよ。|Bên ngoài lạnh đấy.|wa,adj,neyo\n隣|となり|LÂN|bên cạnh (sát nhau)|銀行（ぎんこう）の 隣（となり）に 本屋（ほんや）が あります。|Cạnh ngân hàng có hiệu sách.|no,aru\n近く|ちかく|CẬN|gần, chỗ gần|この 近（ちか）くに 駅（えき）が ありますか。|Gần đây có ga không?|kore,aru,ka\n間|あいだ|GIAN|giữa|銀行（ぎんこう）と 本屋（ほんや）の 間（あいだ）に 喫茶店（きっさてん）が あります。|Giữa ngân hàng và hiệu sách có quán cà phê.|to,no,aru\n|いちばん～||~ nhất|いちばん 上（うえ）に あります。|Ở trên cùng.|ichiban\n#11\n一つ|ひとつ|NHẤT|1 cái|コーヒーを 一（ひと）つ ください。|Cho tôi 1 cà phê.|wo,counter\n二つ|ふたつ|NHỊ|2 cái|ビールを 二（ふた）つ お願（ねが）いします。|Cho tôi 2 bia.|wo,counter\n三つ|みっつ|TAM|3 cái|りんごを 三（みっ）つ ください。|Cho tôi 3 quả táo.|wo,counter\n|いくつ||mấy cái|卵（たまご）は いくつ ありますか。|Có mấy quả trứng?|wa,counter,ka\n一人|ひとり|NHẤT NHÂN|1 người|「何名様（なんめいさま）ですか。」「一人（ひとり）です。」|\"Quý khách mấy người ạ?\" — \"1 người.\"|desu,counter\n二人|ふたり|NHỊ NHÂN|2 người|「何名様（なんめいさま）ですか。」「二人（ふたり）です。」|\"Quý khách mấy người ạ?\" — \"2 người.\"|desu,counter\n～人|～にん|NHÂN|~ người (từ 3 trở lên; 4人（よにん）)|家族（かぞく）は 4人（よにん）です。|Gia đình tôi có 4 người.|wa,desu\n～台|～だい|ĐÀI|~ chiếc (máy, xe)|車（くるま）が 2台（にだい） あります。|Có 2 chiếc xe.|ga_obj,counter\n～枚|～まい|MAI|~ tờ, tấm (vật mỏng)|切手（きって）を 3枚（さんまい） ください。|Cho tôi 3 con tem.|wo,counter\n～回|～かい|HỒI|~ lần|1週間（いっしゅうかん）に 2回（にかい） 日本語（にほんご）を 勉強（べんきょう）します。|Một tuần tôi học tiếng Nhật 2 lần.|freq,wo\n～時間|～じかん|THỜI GIAN|~ tiếng (đồng hồ)|毎日（まいにち） 8時間（はちじかん） 働（はたら）きます。|Mỗi ngày tôi làm 8 tiếng.|period,masu\n～週間|～しゅうかん|CHU GIAN|~ tuần|2週間（にしゅうかん） 休（やす）みます。|Tôi nghỉ 2 tuần.|period\n～か月|～かげつ|NGUYỆT|~ tháng|日本（にほん）に 3か月（さんかげつ） います。|Tôi ở Nhật 3 tháng.|period\n～年|～ねん|NIÊN|~ năm|日本語（にほんご）を 1年（いちねん） 勉強（べんきょう）しました。|Tôi đã học tiếng Nhật 1 năm.|wo,period,past\n|～ぐらい||khoảng ~|駅（えき）まで 10分（じゅっぷん）ぐらい かかります。|Đến ga mất khoảng 10 phút.|kara_made,period\n|かかります||mất (thời gian, tiền)|ハノイから 東京（とうきょう）まで 飛行機（ひこうき）で 6時間（ろくじかん）ぐらい かかります。|Từ Hà Nội đến Tokyo đi máy bay mất khoảng 6 tiếng.|kara_made,de,period\n|どのくらい||bao lâu|会社（かいしゃ）まで どのくらい かかりますか。|Đến công ty mất bao lâu?|kara_made,period,ka\n全部で|ぜんぶで|TOÀN BỘ|tổng cộng|全部（ぜんぶ）で いくらですか。|Tổng cộng bao nhiêu tiền?|de,ka\n|～だけ||chỉ ~|休（やす）みは 日曜日（にちようび）だけです。|Chỉ nghỉ mỗi Chủ Nhật.|wa,dake\n|みんな||tất cả mọi người|みんな 元気（げんき）です。|Mọi người đều khỏe.|adj\n兄弟|きょうだい|HUYNH ĐỆ|anh chị em|兄弟（きょうだい）が いますか。|Anh có anh chị em không?|ga_obj,ka\n兄|あに|HUYNH|anh trai (của mình)|兄（あに）が 一人（ひとり） います。|Tôi có 1 anh trai.|ga_obj,counter\n姉|あね|TỶ|chị gái (của mình)|姉（あね）は ハノイに います。|Chị tôi ở Hà Nội.|wa,aru\n弟|おとうと|ĐỆ|em trai (của mình)|弟（おとうと）は 学生（がくせい）です。|Em trai tôi là sinh viên.|wa,desu\n妹|いもうと|MUỘI|em gái (của mình)|妹（いもうと）が 二人（ふたり） います。|Tôi có 2 em gái.|ga_obj,counter\n外国|がいこく|NGOẠI QUỐC|nước ngoài|来年（らいねん） 外国（がいこく）へ 行（い）きます。|Năm sau tôi đi nước ngoài.|e,masu\n切手|きって|THIẾT THỦ|tem|郵便局（ゆうびんきょく）で 切手（きって）を 買（か）います。|Tôi mua tem ở bưu điện.|de,wo\n封筒|ふうとう|PHONG ĐỒNG|phong bì|封筒（ふうとう）を 1枚（いちまい） ください。|Cho tôi 1 cái phong bì.|wo,counter\n航空便|こうくうびん|HÀNG KHÔNG TIỆN|gửi đường hàng không|航空便（こうくうびん）で お願（ねが）いします。|Gửi đường hàng không giúp tôi.|de\n船便|ふなびん|THUYỀN TIỆN|gửi đường biển|船便（ふなびん）で いくらですか。|Gửi đường biển bao nhiêu tiền?|de,ka\n|かしこまりました||vâng, tôi hiểu rồi ạ (nhân viên nói với khách)|「これ、お願（ねが）いします。」「かしこまりました。」|\"Nhờ anh cái này.\" — \"Vâng, tôi hiểu rồi ạ.\"|\n天気|てんき|THIÊN KHÍ|thời tiết|いい 天気（てんき）ですね。|Trời đẹp nhỉ.|adj,neyo\nお出かけですか|おでかけですか|XUẤT|anh/chị đi đâu đấy? (chào hỏi hàng xóm)|「お出（で）かけですか。」「ええ、ちょっと 郵便局（ゆうびんきょく）まで。」|\"Anh đi đâu đấy?\" — \"Vâng, tôi ra bưu điện chút.\"|kara_made,ka\n|いってきます／いってらっしゃい||tôi đi đây / anh đi nhé|「いってきます。」「いってらっしゃい。」|\"Tôi đi đây.\" — \"Đi nhé.\"|\n#12\n簡単［な］|かんたん|GIẢN ĐƠN|đơn giản, dễ|この 料理（りょうり）は 簡単（かんたん）です。|Món này đơn giản.|kore,wa,adj\n近い|ちかい|CẬN|gần|会社（かいしゃ）は 駅（えき）から 近（ちか）いです。|Công ty gần ga.|wa,kara_made,adj\n遠い|とおい|VIỄN|xa|家（うち）は 会社（かいしゃ）から 遠（とお）いです。|Nhà tôi xa công ty.|wa,kara_made,adj\n速い|はやい|TỐC|nhanh (tốc độ)|新幹線（しんかんせん）は バスより 速（はや）いです。|Shinkansen nhanh hơn xe buýt.|wa,comp,adj\n遅い|おそい|TRÌ|chậm; muộn|この バスは 遅（おそ）いですね。|Xe buýt này chậm nhỉ.|kore,wa,adj,neyo\n多い|おおい|ĐA|nhiều (người, vật)|東京（とうきょう）は 人（ひと）が 多（おお）いです。|Tokyo đông người.|wa,ga_subj,adj\n少ない|すくない|THIỂU|ít|この 町（まち）は 人（ひと）が 少（すく）ないです。|Thị trấn này ít người.|kore,wa,ga_subj,adj\n暖かい|あたたかい|NOÃN|ấm (thời tiết)|今日（きょう）は 暖（あたた）かいですね。|Hôm nay trời ấm nhỉ.|wa,adj,neyo\n涼しい|すずしい|LƯƠNG|mát|日本（にほん）の 秋（あき）は 涼（すず）しいです。|Mùa thu ở Nhật mát.|no,wa,adj\n甘い|あまい|CAM|ngọt|この ケーキは 甘（あま）いです。|Bánh này ngọt.|kore,wa,adj\n辛い|からい|TÂN|cay|ベトナム料理（りょうり）は 辛（から）いですか。|Món Việt có cay không?|wa,adj,ka\n重い|おもい|TRỌNG|nặng|この 荷物（にもつ）は 重（おも）いです。|Hành lý này nặng.|kore,wa,adj\n軽い|かるい|KHINH|nhẹ|この パソコンは 軽（かる）いです。|Máy tính này nhẹ.|kore,wa,adj\n季節|きせつ|QUÝ TIẾT|mùa|どの 季節（きせつ）が いちばん 好（す）きですか。|Anh thích mùa nào nhất?|ichiban,ga_obj,ka\n春|はる|XUÂN|mùa xuân|春（はる）は 桜（さくら）が きれいです。|Mùa xuân hoa anh đào đẹp.|wa,ga_subj,adj\n夏|なつ|HẠ|mùa hè|ハノイの 夏（なつ）は 東京（とうきょう）の 夏（なつ）より 暑（あつ）いです。|Mùa hè ở Hà Nội nóng hơn mùa hè ở Tokyo.|no,wa,comp,adj\n秋|あき|THU|mùa thu|秋（あき）と 冬（ふゆ）と どちらが 好（す）きですか。|Anh thích mùa thu hay mùa đông hơn?|to,comp,ga_obj,ka\n冬|ふゆ|ĐÔNG|mùa đông|冬（ふゆ）の ほうが 好（す）きです。|Tôi thích mùa đông hơn.|comp,ga_obj\n雨|あめ|VŨ|mưa|昨日（きのう）は 雨（あめ）でした。|Hôm qua trời mưa.|wa,adj_past\n雪|ゆき|TUYẾT|tuyết|北海道（ほっかいどう）は 雪（ゆき）が 多（おお）いです。|Hokkaido nhiều tuyết.|wa,ga_subj,adj\n空港|くうこう|KHÔNG CẢNG|sân bay|空港（くうこう）まで 1時間（いちじかん） かかります。|Đến sân bay mất 1 tiếng.|kara_made,period\n海|うみ|HẢI|biển|海（うみ）は きれいでしたか。|Biển có đẹp không?|wa,adj_past,ka\n世界|せかい|THẾ GIỚI|thế giới|世界（せかい）で いちばん 高（たか）い 山（やま）は 何（なん）ですか。|Ngọn núi cao nhất thế giới là gì?|de,ichiban,wa,ka\n|パーティー||bữa tiệc|パーティーは 楽（たの）しかったです。|Bữa tiệc vui lắm.|wa,adj_past\n試験|しけん|THÍ NGHIỆM|kỳ thi|試験（しけん）は 難（むずか）しかったですか。|Bài thi có khó không?|wa,adj_past,ka\n|すきやき||món lẩu sukiyaki|すきやきは とても おいしかったです。|Sukiyaki ngon lắm.|wa,adv,adj_past\n|どちら||cái nào (trong 2 cái)|コーヒーと 紅茶（こうちゃ）と どちらが いいですか。|Cà phê hay trà, anh chọn cái nào?|to,comp,ka\n|どちらも||cả hai|どちらも 好（す）きです。|Tôi thích cả hai.|mo\n|ずっと||hơn hẳn; suốt|東京（とうきょう）は ハノイより ずっと 寒（さむ）いです。|Tokyo lạnh hơn Hà Nội nhiều.|wa,comp,adj\n初めて|はじめて|SƠ|lần đầu tiên|初（はじ）めて 富士山（ふじさん）を 見（み）ました。|Lần đầu tiên tôi được thấy núi Phú Sĩ.|wo,past\n|ただいま||tôi về rồi đây|「ただいま。」「お帰（かえ）りなさい。」|\"Tôi về rồi.\" — \"Anh về rồi à.\"|\n|すごいですね||giỏi quá / tuyệt quá|「試験（しけん）は 100点（ひゃくてん）でした。」「すごいですね。」|\"Tôi được 100 điểm.\" — \"Giỏi quá nhỉ.\"|wa,adj_past,neyo\n疲れました|つかれました|BÌ|mệt rồi|今日（きょう）は 疲（つか）れました。|Hôm nay mệt quá.|wa,past\n#13\n欲しい|ほしい|DỤC|muốn có|新（あたら）しい 車（くるま）が 欲（ほ）しいです。|Tôi muốn có xe mới.|hoshii,adj\n遊びます|あそびます|DU|chơi|日曜日（にちようび）は 友達（ともだち）と 遊（あそ）びます。|Chủ Nhật tôi đi chơi với bạn.|wa,to,masu\n泳ぎます|およぎます|VỊNH|bơi|海（うみ）で 泳（およ）ぎたいです。|Tôi muốn bơi ở biển.|de,tai\n迎えます|むかえます|NGHÊNH|đón|空港（くうこう）へ 友達（ともだち）を 迎（むか）えに 行（い）きます。|Tôi ra sân bay đón bạn.|e,wo,purpose\n結婚します|けっこんします|KẾT HÔN|kết hôn|来年（らいねん） 結婚（けっこん）します。|Năm sau tôi kết hôn.|masu\n買い物します|かいものします|MÃI VẬT|mua sắm|デパートへ 買（か）い物（もの）に 行（い）きます。|Tôi đi trung tâm thương mại mua sắm.|e,purpose\n食事します|しょくじします|THỰC SỰ|dùng bữa|いっしょに 食事（しょくじ）しませんか。|Cùng dùng bữa không?|masenka\n散歩します|さんぽします|TẢN BỘ|đi dạo|公園（こうえん）を 散歩（さんぽ）します。|Tôi đi dạo trong công viên.|wo\n寂しい|さびしい|TỊCH|buồn, cô đơn|家族（かぞく）に 会（あ）いたいです。寂（さび）しいです。|Tôi muốn gặp gia đình. Buồn lắm.|ni_person,tai,adj\n広い|ひろい|QUẢNG|rộng|この 部屋（へや）は 広（ひろ）いですね。|Phòng này rộng nhỉ.|kore,wa,adj,neyo\n狭い|せまい|HIỆP|hẹp, chật|日本（にほん）の アパートは 狭（せま）いです。|Căn hộ ở Nhật chật.|no,wa,adj\n|プール||bể bơi|週末（しゅうまつ）、プールへ 泳（およ）ぎに 行（い）きます。|Cuối tuần tôi đi bơi ở bể bơi.|e,purpose\n川|かわ|XUYÊN|sông|川（かわ）へ 魚（さかな）を 釣（つ）りに 行（い）きます。|Tôi ra sông câu cá.|e,wo,purpose\n釣り|つり|ĐIẾU|câu cá|趣味（しゅみ）は 釣（つ）りです。|Sở thích của tôi là câu cá.|wa,desu\n週末|しゅうまつ|CHU MẠT|cuối tuần|週末（しゅうまつ）は 何（なに）を しますか。|Cuối tuần anh làm gì?|wa,wo,ka\n|～ごろ||khoảng (thời điểm)|7時（しちじ）ごろ 帰（かえ）ります。|Tôi về khoảng 7 giờ.|masu\n何か|なにか|HÀ|cái gì đó|何（なに）か 飲（の）みたいです。|Tôi muốn uống gì đó.|tai\n|どこか||đâu đó|週末（しゅうまつ） どこか 行（い）きましたか。|Cuối tuần anh có đi đâu không?|past,ka\n喉が渇きました|のどがかわきました|HẦU KHÁT|khát nước|喉（のど）が 渇（かわ）きましたね。何（なに）か 飲（の）みませんか。|Khát quá nhỉ. Uống gì không?|ga_subj,past,neyo,masenka\nお腹がすきました|おなかがすきました|PHÚC|đói bụng|お腹（なか）が すきました。昼（ひる）ご飯（はん）を 食（た）べに 行（い）きましょう。|Đói bụng rồi. Đi ăn trưa thôi.|ga_subj,past,wo,purpose,mashou\n|そうしましょう||làm vậy đi|「駅（えき）の 前（まえ）で 会（あ）いましょうか。」「ええ、そうしましょう。」|\"Gặp nhau trước ga nhé?\" — \"Ừ, làm vậy đi.\"|no,de,mashouka,mashou\nご注文は|ごちゅうもんは|CHÚ VĂN|quý khách gọi món gì ạ?|「ご注文（ちゅうもん）は？」「牛丼（ぎゅうどん）を ください。」|\"Quý khách gọi gì ạ?\" — \"Cho tôi cơm bò.\"|honor,wa,kudasai\n定食|ていしょく|ĐỊNH THỰC|suất cơm (set)|てんぷら定食（ていしょく）を 二（ふた）つ ください。|Cho tôi 2 suất cơm tempura.|kudasai,counter\n少々お待ちください|しょうしょうおまちください|THIỂU THIỂU · ĐÃI|xin vui lòng chờ một chút|かしこまりました。少々（しょうしょう） お待（ま）ち ください。|Vâng, xin quý khách chờ một chút.|\n別々に|べつべつに|BIỆT BIỆT|(trả tiền) riêng từng người|すみません、別々（べつべつ）に お願（ねが）いします。|Xin lỗi, cho chúng tôi trả riêng.|\n会議|かいぎ|HỘI NGHỊ|cuộc họp|会議（かいぎ）は 何時（なんじ）からですか。|Cuộc họp bắt đầu lúc mấy giờ?|wa,kara_made,ka\n#14\n|つけます||bật (đèn, điều hòa)|暑（あつ）いですね。エアコンを つけましょうか。|Nóng nhỉ. Để tôi bật điều hòa nhé?|adj,neyo,wo,mashouka\n消します|けします|TIÊU|tắt|電気（でんき）を 消（け）して ください。|Hãy tắt đèn giúp tôi.|wo,te_kudasai\n開けます|あけます|KHAI|mở|窓（まど）を 開（あ）けましょうか。|Tôi mở cửa sổ nhé?|wo,mashouka\n閉めます|しめます|BẾ|đóng|ドアを 閉（し）めて ください。|Hãy đóng cửa lại.|wo,te_kudasai\n急ぎます|いそぎます|CẤP|vội|急（いそ）いで ください。時間（じかん）が ありません。|Nhanh lên, không còn thời gian đâu.|te_kudasai,ga_obj\n待ちます|まちます|ĐÃI|đợi|ちょっと 待（ま）って ください。|Đợi một chút nhé.|te_kudasai\n持ちます|もちます|TRÌ|cầm, mang|荷物（にもつ）を 持（も）ちましょうか。|Để tôi xách đồ cho nhé?|wo,mashouka\n取ります|とります|THỦ|lấy, chuyền|すみません、塩（しお）を 取（と）って ください。|Xin lỗi, lấy giúp tôi lọ muối.|wo,te_kudasai\n手伝います|てつだいます|THỦ TRUYỀN|giúp đỡ|ちょっと 手伝（てつだ）って ください。|Giúp tôi một chút với.|te_kudasai\n呼びます|よびます|HÔ|gọi|タクシーを 呼（よ）びましょうか。|Tôi gọi taxi nhé?|wo,mashouka\n話します|はなします|THOẠI|nói chuyện|もう 少（すこ）し ゆっくり 話（はな）して ください。|Xin nói chậm hơn một chút.|te_kudasai\n使います|つかいます|SỬ|sử dụng|この 機械（きかい）の 使（つか）い方（かた）を 教（おし）えて ください。|Hãy chỉ tôi cách dùng cái máy này.|kore,no,wo,te_kudasai\n止めます|とめます|CHỈ|dừng (xe)|すみません、ここで 止（と）めて ください。|Xin dừng ở đây giúp tôi. (nói với taxi)|koko,de,te_kudasai\n曲がります|まがります|KHÚC|rẽ|次（つぎ）の 信号（しんごう）を 右（みぎ）へ 曲（ま）がって ください。|Rẽ phải ở đèn tín hiệu tiếp theo.|no,wo,e,te_kudasai\n降ります|ふります|GIÁNG|(mưa) rơi|雨（あめ）が 降（ふ）って います。|Trời đang mưa.|ga_subj,te_iru\n|コピーします||photo|この 資料（しりょう）を 10枚（じゅうまい） コピーして ください。|Photo giúp tôi tài liệu này 10 bản.|kore,wo,counter,te_kudasai\n見せます|みせます|KIẾN|cho xem|パスポートを 見（み）せて ください。|Cho tôi xem hộ chiếu.|wo,te_kudasai\n|まっすぐ||thẳng|この 道（みち）を まっすぐ 行（い）って ください。|Hãy đi thẳng con đường này.|kore,wo,te_kudasai\n|ゆっくり||chậm rãi, thong thả|どうぞ ゆっくり して ください。|Anh cứ thong thả nhé.|te_kudasai\n|すぐ||ngay|すぐ 行（い）きます。|Tôi đi ngay.|masu\n|あとで||lát nữa, sau|あとで 電話（でんわ）します。|Lát nữa tôi gọi.|masu\nもう少し|もうすこし|THIỂU|thêm chút nữa|もう 少（すこ）し 待（ま）って ください。|Đợi thêm chút nữa nhé.|te_kudasai\n|さあ||nào (thúc giục)|さあ、行（い）きましょう。|Nào, đi thôi.|mashou\nこれでお願いします|これでおねがいします|NGUYỆN|tôi trả bằng cái này|「3,500円（さんぜんごひゃくえん）です。」「じゃ、これで お願（ねが）いします。」|\"3.500 yên ạ.\" — \"Vậy tôi gửi tiền này.\"|de\nお釣り|おつり|ĐIẾU|tiền thừa|はい、お釣（つ）りです。|Đây là tiền thừa của quý khách.|desu\n塩|しお|DIÊM|muối|塩（しお）を 少（すこ）し 入（い）れて ください。|Cho thêm chút muối.|wo,te_kudasai\n砂糖|さとう|SA ĐƯỜNG|đường|コーヒーに 砂糖（さとう）を 入（い）れますか。|Anh có cho đường vào cà phê không?|ni_dest,wo,ka\n読み方|よみかた|ĐỘC PHƯƠNG|cách đọc|この 漢字（かんじ）の 読（よ）み方（かた）を 教（おし）えて ください。|Chỉ tôi cách đọc chữ Hán này.|kore,no,wo,te_kudasai\n#15\n置きます|おきます|TRÍ|đặt, để|ここに 荷物（にもつ）を 置（お）いても いいですか。|Tôi để đồ ở đây được không?|wo,temoii\n作ります|つくります|TÁC|làm, chế tạo|この 会社（かいしゃ）は 車（くるま）を 作（つく）って います。|Công ty này sản xuất ô tô.|kore,wa,wo,te_iru\n売ります|うります|MẠI|bán|あの 店（みせ）で 切手（きって）を 売（う）って いますか。|Cửa hàng kia có bán tem không?|kore,de,wo,te_iru,ka\n知ります|しります|TRI|biết (biết: 知（し）って います; không biết: 知（し）りません)|「田中（たなか）さんの 電話（でんわ）番号（ばんごう）を 知（し）って いますか。」「いいえ、知（し）りません。」|\"Anh có biết số điện thoại anh Tanaka không?\" — \"Không, tôi không biết.\"|no,wo,shiru,te_iru,ka\n住みます|すみます|TRÚ|sống, ở|ハノイに 住（す）んで います。|Tôi sống ở Hà Nội.|te_iru\n研究します|けんきゅうします|NGHIÊN CỨU|nghiên cứu|大学（だいがく）で 経済（けいざい）を 研究（けんきゅう）して います。|Tôi đang nghiên cứu kinh tế ở trường đại học.|de,wo,te_iru\n勤めます|つとめます|CẦN|làm việc (cho công ty)|ガス会社（がいしゃ）に 勤（つと）めて います。|Tôi làm việc cho một công ty gas.|te_iru\n資料|しりょう|TƯ LIỆU|tài liệu|この 資料（しりょう）を もらっても いいですか。|Tôi lấy tài liệu này được không?|kore,wo,temoii\n|カタログ||catalogue|カタログを 見（み）せて ください。|Cho tôi xem catalogue.|wo,te_kudasai\n時刻表|じこくひょう|THỜI KHẮC BIỂU|bảng giờ tàu xe|駅（えき）で 時刻表（じこくひょう）を もらいました。|Tôi đã lấy bảng giờ tàu ở ga.|de,wo,past\n製品|せいひん|CHẾ PHẨM|sản phẩm|これは 会社（かいしゃ）の 新（あたら）しい 製品（せいひん）です。|Đây là sản phẩm mới của công ty.|kore,wa,no,adj\n服|ふく|PHỤC|quần áo|この 服（ふく）は どこで 売（う）って いますか。|Bộ quần áo này bán ở đâu?|kore,wa,de,te_iru,ka\n歯医者|はいしゃ|XỈ Y GIẢ|nha sĩ; phòng khám răng|午後（ごご） 歯医者（はいしゃ）へ 行（い）きます。|Chiều nay tôi đi nha sĩ.|e\n独身|どくしん|ĐỘC THÂN|độc thân|「結婚（けっこん）して いますか。」「いいえ、独身（どくしん）です。」|\"Anh lập gia đình chưa?\" — \"Chưa, tôi còn độc thân.\"|te_iru,ka\n特に|とくに|ĐẶC|đặc biệt là|日本（にほん）料理（りょうり）、特（とく）に すしが 好（す）きです。|Tôi thích món Nhật, đặc biệt là sushi.|ga_obj\n思い出します|おもいだします|TƯ XUẤT|nhớ lại|家族（かぞく）を よく 思（おも）い出（だ）します。|Tôi thường nhớ đến gia đình.|wo,adv,masu\n|いらっしゃいます||có, ở (kính ngữ của います)|ご家族（かぞく）は どちらに いらっしゃいますか。|Gia đình anh sống ở đâu ạ?|honor,wa,ka\n高校|こうこう|CAO HIỆU|trường cấp 3|高校（こうこう）は 駅（えき）の 近（ちか）くに あります。|Trường cấp 3 ở gần ga.|wa,no,aru\n|～ても いいですか||tôi ~ được không? (xin phép)|写真（しゃしん）を 撮（と）っても いいですか。|Tôi chụp ảnh được không?|wo,temoii\n|～ては いけません||không được ~ (cấm)|ここで たばこを 吸（す）っては いけません。|Không được hút thuốc ở đây.|koko,de,wo,tewa\n|～て います||(trạng thái) đã ~ và vẫn đang thế|田中（たなか）さんは 結婚（けっこん）して います。|Anh Tanaka đã kết hôn.|wa,san,te_iru\n|どうぞ||xin mời; cứ tự nhiên|「座（すわ）っても いいですか。」「ええ、どうぞ。」|\"Tôi ngồi được không?\" — \"Vâng, xin mời.\"|temoii\n#16\n乗ります|のります|THỪA|lên (tàu, xe)|駅（えき）で 電車（でんしゃ）に 乗（の）ります。|Tôi lên tàu ở ga.|de,ni_dest\n降ります|おります|GIÁNG|xuống (tàu, xe)|次（つぎ）の 駅（えき）で 降（お）ります。|Tôi xuống ở ga tiếp theo.|no,de\n乗り換えます|のりかえます|THỪA HOÁN|đổi tàu, chuyển xe|東京（とうきょう）で 新幹線（しんかんせん）に 乗（の）り換（か）えて ください。|Hãy chuyển sang Shinkansen ở Tokyo.|de,ni_dest,te_kudasai\n浴びます|あびます|DỤC|tắm (vòi sen)|朝（あさ） 起（お）きて、シャワーを 浴（あ）びます。|Sáng dậy tôi tắm vòi sen.|te_and,wo\n入れます|いれます|NHẬP|cho vào|カードを 入（い）れて、番号（ばんごう）を 押（お）します。|Cho thẻ vào rồi bấm mã số.|wo,te_and\n出します|だします|XUẤT|lấy ra; nộp; gửi|レポートを 出（だ）して から、帰（かえ）ります。|Nộp báo cáo xong tôi sẽ về.|wo,tekara\n下ろします|おろします|HẠ|rút (tiền)|銀行（ぎんこう）で お金（かね）を 下（お）ろします。|Tôi rút tiền ở ngân hàng.|de,wo\n押します|おします|ÁP|bấm, ấn|この ボタンを 押（お）して ください。|Hãy bấm nút này.|kore,wo,te_kudasai\n始めます|はじめます|THỦY|bắt đầu|じゃ、会議（かいぎ）を 始（はじ）めましょう。|Vậy chúng ta bắt đầu cuộc họp nhé.|wo,mashou\n見学します|けんがくします|KIẾN HỌC|tham quan học tập|工場（こうじょう）を 見学（けんがく）しました。|Tôi đã đi tham quan nhà máy.|wo,past\n若い|わかい|NHƯỢC|trẻ|田中（たなか）さんは 若（わか）くて、元気（げんき）です。|Anh Tanaka trẻ và khỏe.|wa,adj_te\n長い|ながい|TRƯỜNG|dài|この 映画（えいが）は 長（なが）くて、つまらないです。|Bộ phim này dài và chán.|kore,wa,adj_te\n短い|みじかい|ĐOẢN|ngắn|夏休（なつやす）みは 短（みじか）いです。|Kỳ nghỉ hè ngắn.|wa,adj\n明るい|あかるい|MINH|sáng sủa; vui vẻ|この 部屋（へや）は 明（あか）るくて、広（ひろ）いです。|Phòng này sáng và rộng.|kore,wa,adj_te\n暗い|くらい|ÁM|tối|外（そと）は もう 暗（くら）いです。|Bên ngoài đã tối rồi.|wa,adj\n背が高い|せがたかい|BỐI CAO|cao (người)|弟（おとうと）は 背（せ）が 高（たか）いです。|Em trai tôi cao.|wa,ga_subj,adj\n頭がいい|あたまがいい|ĐẦU|thông minh|妹（いもうと）は 頭（あたま）が いいです。|Em gái tôi thông minh.|wa,ga_subj,adj\n体|からだ|THỂ|cơ thể, sức khỏe|毎朝（まいあさ） 走（はし）ります。体（からだ）に いいですから。|Sáng nào tôi cũng chạy, vì tốt cho sức khỏe.|reason,adj\n顔|かお|NHAN|mặt|顔（かお）を 洗（あら）って、歯（は）を 磨（みが）きます。|Rửa mặt rồi đánh răng.|wo,te_and\n目|め|MỤC|mắt|猫（ねこ）は 目（め）が 大（おお）きいです。|Mèo có đôi mắt to.|wa,ga_subj,adj\n|おなか||bụng|おなかが 痛（いた）いです。|Tôi đau bụng.|ga_subj,adj\n足|あし|TÚC|chân|たくさん 歩（ある）きましたから、足（あし）が 痛（いた）いです。|Tôi đã đi bộ nhiều nên đau chân.|reason,past,ga_subj,adj\n|サービス||dịch vụ|この ホテルは サービスが いいです。|Khách sạn này dịch vụ tốt.|kore,wa,ga_subj,adj\n|どうやって||làm thế nào, bằng cách nào|空港（くうこう）まで どうやって 行（い）きますか。|Đến sân bay đi bằng cách nào?|kara_made,doyatte,ka\n|どの～||~ nào (trong nhiều cái)|どの 人（ひと）が 田中（たなか）さんですか。|Người nào là anh Tanaka?|ga_subj,ka\n|～て、～||làm ~ rồi ~ (nối hành động)|朝（あさ） ご飯（はん）を 食（た）べて、会社（かいしゃ）へ 行（い）きます。|Ăn sáng xong tôi đi làm.|wo,te_and,e\n|～て から||sau khi ~|仕事（しごと）が 終（お）わって から、飲（の）みに 行（い）きます。|Xong việc tôi đi nhậu.|ga_subj,tekara,purpose\n#17\n覚えます|おぼえます|GIÁC|nhớ, thuộc|毎日（まいにち） 漢字（かんじ）を 五（いつ）つ 覚（おぼ）えます。|Mỗi ngày tôi thuộc 5 chữ Hán.|wo,counter\n忘れます|わすれます|VONG|quên|宿題（しゅくだい）を 忘（わす）れないで ください。|Đừng quên bài tập nhé.|wo,naide\n|なくします||làm mất|財布（さいふ）を なくしました。|Tôi làm mất ví rồi.|wo,past\n払います|はらいます|PHẤT|trả (tiền)|カードで 払（はら）っても いいですか。|Trả bằng thẻ được không?|de,temoii\n返します|かえします|PHẢN|trả lại|金曜日（きんようび）までに 本（ほん）を 返（かえ）さなければ なりません。|Tôi phải trả sách chậm nhất là thứ Sáu.|madeni,wo,nakereba\n出かけます|でかけます|XUẤT|ra ngoài|今日（きょう）は 出（で）かけません。家（うち）で 休（やす）みます。|Hôm nay tôi không ra ngoài. Tôi nghỉ ở nhà.|wa,de\n脱ぎます|ぬぎます|THOÁT|cởi (giày, quần áo)|ここで 靴（くつ）を 脱（ぬ）いで ください。|Hãy cởi giày ở đây.|koko,de,wo,te_kudasai\n心配します|しんぱいします|TÂM PHỐI|lo lắng|大丈夫（だいじょうぶ）です。心配（しんぱい）しないで ください。|Không sao đâu. Đừng lo.|naide\n残業します|ざんぎょうします|TÀN NGHIỆP|làm thêm giờ|今晩（こんばん）は 残業（ざんぎょう）しなければ なりません。|Tối nay tôi phải làm thêm giờ.|wa,nakereba\n出張します|しゅっちょうします|XUẤT TRƯƠNG|đi công tác|来週（らいしゅう） 大阪（おおさか）へ 出張（しゅっちょう）します。|Tuần sau tôi đi công tác Osaka.|e\n薬|くすり|DƯỢC|thuốc|この 薬（くすり）を 一日（いちにち） 3回（さんかい） 飲（の）んで ください。|Uống thuốc này ngày 3 lần.|kore,wo,freq,te_kudasai\nお風呂|おふろ|PHONG LỮ|bồn tắm|今晩（こんばん）は お風呂（ふろ）に 入（はい）らないで ください。|Tối nay đừng tắm bồn nhé.|wa,ni_dest,naide\n大切［な］|たいせつ|ĐẠI THIẾT|quan trọng|これは 大切（たいせつ）な 資料（しりょう）です。|Đây là tài liệu quan trọng.|kore,wa,adj\n大丈夫［な］|だいじょうぶ|ĐẠI TRƯỢNG PHU|không sao, ổn|「大丈夫（だいじょうぶ）ですか。」「はい、大丈夫（だいじょうぶ）です。」|\"Anh không sao chứ?\" — \"Vâng, tôi ổn.\"|ka,adj\n危ない|あぶない|NGUY|nguy hiểm|危（あぶ）ないですから、入（はい）らないで ください。|Nguy hiểm, đừng vào.|reason,naide\n熱|ねつ|NHIỆT|sốt|熱（ねつ）が あります。|Tôi bị sốt.|ga_obj\n病気|びょうき|BỆNH KHÍ|bệnh|病気（びょうき）でしたから、会社（かいしゃ）を 休（やす）みました。|Vì bị ốm nên tôi đã nghỉ làm.|reason,adj_past,wo,past\n風邪|かぜ|PHONG TÀ|cảm, cảm lạnh (cúm: インフルエンザ)|風邪（かぜ）を ひきました。|Tôi bị cảm rồi.|wo,past\n喉|のど|HẦU|họng|喉（のど）が 痛（いた）いです。|Tôi đau họng.|ga_subj,adj\n上着|うわぎ|THƯỢNG TRƯỚC|áo khoác|上着（うわぎ）を 脱（ぬ）いでも いいですか。|Tôi cởi áo khoác được không?|wo,temoii\n|～までに||chậm nhất là ~, trước ~ (hạn chót)|明日（あした）の 10時（じゅうじ）までに 来（き）て ください。|Hãy đến muộn nhất là 10 giờ ngày mai.|no,madeni,te_kudasai\n|ですから||vì vậy|明日（あした）は 試験（しけん）です。ですから、今晩（こんばん）は 出（で）かけません。|Mai thi. Vì vậy tối nay tôi không ra ngoài.|wa\n|どうしましたか||anh bị làm sao? (bác sĩ hỏi)|「どうしましたか。」「頭（あたま）が 痛（いた）いです。」|\"Anh bị sao vậy?\" — \"Tôi đau đầu.\"|ga_subj,adj,ka,past\nお大事に|おだいじに|ĐẠI SỰ|chúc mau khỏe (nói với người ốm)|じゃ、お大事（だいじ）に。|Vậy chúc anh mau khỏe nhé.|\n|～なくても いいです||không ~ cũng được|明日（あした）は 来（こ）なくても いいです。|Mai anh không đến cũng được.|wa,nakutemo\n#18\n|できます||có thể; làm được|日本語（にほんご）が 少（すこ）し できます。|Tôi biết một chút tiếng Nhật.|ga_obj,dekiru\n洗います|あらいます|TẨY|rửa|食（た）べる まえに、手（て）を 洗（あら）います。|Rửa tay trước khi ăn.|mae,wo\n弾きます|ひきます|ĐÀN|chơi (nhạc cụ)|ピアノを 弾（ひ）く ことが できます。|Tôi biết chơi piano.|wo,dekiru\n歌います|うたいます|CA|hát|カラオケで 日本（にほん）の 歌（うた）を 歌（うた）います。|Tôi hát bài hát Nhật ở karaoke.|de,no,wo\n集めます|あつめます|TẬP|sưu tầm, thu thập|趣味（しゅみ）は 切手（きって）を 集（あつ）める ことです。|Sở thích của tôi là sưu tầm tem.|wa,wo,shumi\n捨てます|すてます|XẢ|vứt|ごみは ここに 捨（す）てて ください。|Hãy vứt rác ở đây.|wa,koko,te_kudasai\n換えます|かえます|HOÁN|đổi (tiền)|銀行（ぎんこう）で ドルを 円（えん）に 換（か）えます。|Tôi đổi đô la sang yên ở ngân hàng.|de,wo\n運転します|うんてんします|VẬN CHUYỂN|lái (xe)|車（くるま）を 運転（うんてん）する ことが できますか。|Anh có biết lái ô tô không?|wo,dekiru,ka\n予約します|よやくします|DỰ ƯỚC|đặt trước|レストランを 予約（よやく）しました。|Tôi đã đặt nhà hàng rồi.|wo,past\n現金|げんきん|HIỆN KIM|tiền mặt|現金（げんきん）で 払（はら）います。|Tôi trả bằng tiền mặt.|de\n趣味|しゅみ|THÚ VỊ|sở thích|趣味（しゅみ）は 何（なん）ですか。|Sở thích của anh là gì?|wa,ka\n日記|にっき|NHẬT KÝ|nhật ký|寝（ね）る まえに、日本語（にほんご）で 日記（にっき）を 書（か）きます。|Trước khi ngủ tôi viết nhật ký bằng tiếng Nhật.|mae,de,wo\n課長|かちょう|KHÓA TRƯỞNG|trưởng phòng/ban|課長（かちょう）は 今（いま） 会議（かいぎ）中（ちゅう）です。|Trưởng phòng đang họp.|wa,desu\n部長|ぶちょう|BỘ TRƯỞNG|trưởng bộ phận|部長（ぶちょう）に 資料（しりょう）を 出（だ）しました。|Tôi đã nộp tài liệu cho trưởng bộ phận.|ni_person,wo,past\n社長|しゃちょう|XÃ TRƯỞNG|giám đốc|社長（しゃちょう）は 毎朝（まいあさ） 7時（しちじ）に 来（き）ます。|Giám đốc sáng nào cũng đến lúc 7 giờ.|wa,ni_time\n動物|どうぶつ|ĐỘNG VẬT|động vật|どんな 動物（どうぶつ）が 好（す）きですか。|Anh thích con vật nào?|dou,ga_obj,ka\n|～メートル||~ mét|100メートル 泳（およ）ぐ ことが できます。|Tôi có thể bơi 100 mét.|dekiru\n|～まえに||trước khi ~|会議（かいぎ）の まえに、資料（しりょう）を コピーします。|Trước cuộc họp, tôi photo tài liệu.|no,mae,wo\n|なかなか||mãi mà (không) ~; khá|日本（にほん）では なかなか 馬（うま）を 見（み）る ことが できません。|Ở Nhật hiếm khi thấy ngựa.|wa,wo,dekiru\n|ぜひ||nhất định|ぜひ ベトナムへ 来（き）て ください。|Nhất định hãy đến Việt Nam nhé.|e,te_kudasai\n本当ですか|ほんとうですか|BẢN ĐƯƠNG|thật không?|「来月（らいげつ） 結婚（けっこん）します。」「本当（ほんとう）ですか。おめでとうございます。」|\"Tháng sau tôi cưới.\" — \"Thật à? Chúc mừng anh.\"|ka\n|カラオケ||karaoke|週末（しゅうまつ） カラオケに 行（い）きませんか。|Cuối tuần đi karaoke không?|purpose,masenka\n質問|しつもん|CHẤT VẤN|câu hỏi|質問（しつもん）が あります。|Tôi có câu hỏi.|ga_obj\n#19\n登ります|のぼります|ĐĂNG|leo (núi)|富士山（ふじさん）に 登（のぼ）った ことが ありますか。|Anh đã từng leo núi Phú Sĩ chưa?|ni_dest,takoto,ka\n泊まります|とまります|BẠC|trọ lại|旅館（りょかん）に 泊（と）まった ことが あります。|Tôi từng ở nhà trọ kiểu Nhật.|ni_dest,takoto\n掃除します|そうじします|TẢO TRỪ|dọn dẹp|日曜日（にちようび）は 掃除（そうじ）したり、買（か）い物（もの）したり します。|Chủ Nhật tôi dọn dẹp, đi mua sắm…|wa,tari\n洗濯します|せんたくします|TẨY TRẠC|giặt giũ|毎朝（まいあさ） 洗濯（せんたく）します。|Sáng nào tôi cũng giặt đồ.|masu\n|なります||trở nên, trở thành|寒（さむ）く なりましたね。|Trời trở lạnh rồi nhỉ.|naru,neyo,past\n眠い|ねむい|MIÊN|buồn ngủ|昨日（きのう） 遅（おそ）く 寝（ね）ましたから、眠（ねむ）いです。|Hôm qua ngủ muộn nên buồn ngủ.|reason,adj,past\n強い|つよい|CƯỜNG|mạnh|この チームは 強（つよ）いです。|Đội này mạnh.|kore,wa,adj\n弱い|よわい|NHƯỢC|yếu|私（わたし）は お酒（さけ）に 弱（よわ）いです。|Tôi uống rượu kém.|wa,adj\n調子|ちょうし|ĐIỀU TỬ|tình trạng (cơ thể, máy)|最近（さいきん） 体（からだ）の 調子（ちょうし）が いいです。|Dạo này sức khỏe tốt.|no,ga_subj,adj\n練習|れんしゅう|LUYỆN TẬP|luyện tập|毎日（まいにち） 会話（かいわ）を 練習（れんしゅう）して います。|Ngày nào tôi cũng luyện hội thoại.|wo,te_iru\n|ゴルフ||gôn|ゴルフを した ことが ありません。|Tôi chưa từng chơi gôn.|wo,takoto\n相撲|すもう|TƯƠNG PHÁC|sumo|相撲（すもう）を 見（み）た ことが ありますか。|Anh đã từng xem sumo chưa?|wo,takoto,ka\n一度|いちど|NHẤT ĐỘ|một lần|一度（いちど） 北海道（ほっかいどう）へ 行（い）きたいです。|Tôi muốn đi Hokkaido một lần.|e,tai\n一度も|いちども|NHẤT ĐỘ|chưa lần nào|すしを 一度（いちど）も 食（た）べた ことが ありません。|Tôi chưa ăn sushi lần nào.|wo,takoto\n|だんだん||dần dần|日本語（にほんご）が だんだん 上手（じょうず）に なりました。|Tiếng Nhật của tôi dần dần giỏi lên.|ga_subj,naru,past\n|もうすぐ||sắp sửa|もうすぐ 夏（なつ）ですね。|Sắp đến mùa hè rồi nhỉ.|neyo\n|おかげさまで||nhờ trời / nhờ anh chị (đáp lời hỏi thăm)|「お元気（げんき）ですか。」「はい、おかげさまで。」|\"Anh khỏe không?\" — \"Vâng, nhờ trời tôi vẫn khỏe.\"|honor,ka\n乾杯|かんぱい|CAN BÔI|cạn ly!|じゃ、乾杯（かんぱい）！|Nào, cạn ly!|\n|ダイエット||ăn kiêng|ダイエットを して いますから、甘（あま）い 物（もの）は 食（た）べません。|Tôi đang ăn kiêng nên không ăn đồ ngọt.|wo,te_iru,reason,wa\n無理［な］|むり|VÔ LÝ|quá sức, không thể|無理（むり）を しないで ください。|Đừng cố quá sức nhé.|wo,naide\n|～たり ～たり します||làm những việc như ~, ~|週末（しゅうまつ）は 映画（えいが）を 見（み）たり、買（か）い物（もの）を したり します。|Cuối tuần tôi xem phim, mua sắm…|wa,wo,tari\n|～た ことが あります||đã từng ~|日本（にほん）へ 行（い）った ことが あります。|Tôi đã từng đi Nhật.|e,takoto\n#20\n要ります|いります|YẾU|cần|「ビザが 要（い）る？」「うん、要（い）る。」|\"Có cần visa không?\" — \"Ừ, cần.\"|casual,ga_obj\n調べます|しらべます|ĐIỀU|tra cứu, tìm hiểu|電車（でんしゃ）の 時間（じかん）を 調（しら）べます。|Tôi tra giờ tàu.|no,wo\n修理します|しゅうりします|TU LÝ|sửa chữa|自転車（じてんしゃ）を 修理（しゅうり）しました。|Tôi đã sửa xe đạp.|wo,past\n僕|ぼく|BỘC|tôi (nam, thân mật)|僕（ぼく）は 行（い）かない。|Tớ không đi đâu.|wa,casual\n君|きみ|QUÂN|cậu, em (thân mật, hoặc người trên nói với người dưới; nam hay dùng)|君（きみ）も 行（い）く？|Cậu cũng đi chứ?|mo,casual\n|～くん||cậu ~ (gọi nam ít tuổi hơn)|田中（たなか）くん、ちょっと 来（き）て。|Tanaka ơi, qua đây chút.|casual\n|うん||ừ (thân mật)|「明日（あした） 来（く）る？」「うん、行（い）く。」|\"Mai đến không?\" — \"Ừ, đi.\"|casual\n|ううん||không (thân mật)|「もう 食（た）べた？」「ううん、まだ。」|\"Ăn chưa?\" — \"Chưa.\"|casual\n言葉|ことば|NGÔN DIỆP|từ ngữ|この 言葉（ことば）の 意味（いみ）、わかる？|Cậu hiểu nghĩa từ này không?|no,casual\n着物|きもの|TRƯỚC VẬT|kimono|着物（きもの）は きれいだね。|Kimono đẹp nhỉ.|wa,casual,neyo\n|ビザ||visa|ビザは もう 取（と）った？|Làm visa chưa?|wa,casual\n初め|はじめ|SƠ|lúc đầu|初（はじ）めは 難（むずか）しかったけど、今（いま）は 楽（たの）しい。|Lúc đầu khó nhưng giờ thì vui.|wa,adj_past,kedo,casual\n終わり|おわり|CHUNG|kết thúc, cuối|今月（こんげつ）の 終（お）わりに 国（くに）へ 帰（かえ）る。|Cuối tháng này tớ về nước.|no,ni_time,e,casual\n|こっち／そっち／あっち||phía này / đó / kia (thân mật)|こっちの ほうが 安（やす）いよ。|Cái này rẻ hơn đấy.|no,comp,neyo,casual\n|どっち||cái nào (thân mật)|どっちが いい？|Cái nào được?|ga_subj,casual\nこの間|このあいだ|GIAN|hôm trước|この間（あいだ）は ありがとう。|Cảm ơn cậu chuyện hôm trước nhé.|wa\n|～けど||nhưng (thân mật của が)|行（い）きたいけど、時間（じかん）が ない。|Muốn đi lắm nhưng không có thời gian.|tai,kedo,ga_obj,casual\n|よかったら||nếu được thì|よかったら、いっしょに 行（い）かない？|Nếu được thì đi cùng không?|nai_invite,casual\n|～ない？||~ không? (rủ, thân mật)|今晩（こんばん）、飲（の）みに 行（い）かない？|Tối nay đi nhậu không?|purpose,nai_invite,casual\n|いいよ||được thôi (thân mật)|「これ、使（つか）っても いい？」「いいよ。」|\"Dùng cái này được không?\" — \"Được thôi.\"|temoii,casual,neyo\n|そうだね||ừ nhỉ (đồng tình)|「寒（さむ）いね。」「そうだね。」|\"Lạnh nhỉ.\" — \"Ừ nhỉ.\"|neyo,casual\n|ごめん||xin lỗi (thân mật)|ごめん、遅（おく）れた。|Xin lỗi, tớ đến muộn.|casual\n#21\n思います|おもいます|TƯ|nghĩ|明日（あした）は 雨（あめ）が 降（ふ）ると 思（おも）います。|Tôi nghĩ mai trời sẽ mưa.|wa,ga_subj,omou\n言います|いいます|NGÔN|nói|田中（たなか）さんは 明日（あした） 休（やす）むと 言（い）いました。|Anh Tanaka nói mai sẽ nghỉ.|wa,iu,past\n足ります|たります|TÚC|đủ|お金（かね）が 足（た）りません。|Không đủ tiền.|ga_subj\n勝ちます|かちます|THẮNG|thắng|どちらが 勝（か）つと 思（おも）いますか。|Anh nghĩ bên nào sẽ thắng?|ga_subj,omou,ka\n負けます|まけます|PHỤ|thua|日本（にほん）は 負（ま）けたと 思（おも）います。|Tôi nghĩ Nhật thua rồi.|wa,omou\n役に立ちます|やくにたちます|DỊCH LẬP|có ích|この 辞書（じしょ）は とても 役（やく）に 立（た）ちます。|Cuốn từ điển này rất có ích.|kore,wa,adv\n無駄［な］|むだ|VÔ ĐÀ|lãng phí|時間（じかん）の 無駄（むだ）です。|Phí thời gian.|no,desu\n不便［な］|ふべん|BẤT TIỆN|bất tiện|この 町（まち）の 交通（こうつう）は 不便（ふべん）だと 思（おも）います。|Tôi thấy giao thông ở thị trấn này bất tiện.|kore,no,wa,omou\n同じ|おなじ|ĐỒNG|giống nhau|私（わたし）も 同（おな）じ 意見（いけん）です。|Tôi cũng cùng ý kiến.|mo,desu\n|すごい||ghê, tuyệt|あの 人（ひと）は すごいですね。|Người kia giỏi thật nhỉ.|kore,wa,adj,neyo\n首相|しゅしょう|THỦ TƯỚNG|thủ tướng|首相（しゅしょう）は 来月（らいげつ） ベトナムへ 行（い）くと 言（い）いました。|Thủ tướng nói tháng sau sẽ đi Việt Nam.|wa,e,iu,past\n試合|しあい|THÍ HỢP|trận đấu|サッカーの 試合（しあい）を 見（み）に 行（い）きませんか。|Đi xem trận bóng không?|no,wo,purpose,masenka\n意見|いけん|Ý KIẾN|ý kiến|部長（ぶちょう）の 意見（いけん）を 聞（き）きました。|Tôi đã hỏi ý kiến trưởng bộ phận.|no,wo,past\n交通|こうつう|GIAO THÔNG|giao thông|東京（とうきょう）は 交通（こうつう）が 便利（べんり）だと 思（おも）います。|Tôi nghĩ giao thông ở Tokyo tiện lợi.|wa,ga_subj,omou\n最近|さいきん|TỐI CẬN|gần đây, dạo này|最近（さいきん）、忙（いそが）しいですか。|Dạo này anh bận không?|adj,ka\n|たぶん||có lẽ|田中（たなか）さんは たぶん 来（こ）ないと 思（おも）います。|Tôi nghĩ có lẽ anh Tanaka sẽ không đến.|wa,omou\n|きっと||chắc chắn|きっと 大丈夫（だいじょうぶ）だと 思（おも）います。|Tôi nghĩ chắc chắn sẽ ổn thôi.|omou\n本当に|ほんとうに|BẢN ĐƯƠNG|thật sự|本当（ほんとう）に ありがとう ございました。|Thật sự cảm ơn anh rất nhiều.|\n|そんなに||(không) ~ đến thế|そんなに 難（むずか）しくないと 思（おも）います。|Tôi nghĩ không khó đến thế đâu.|adj,omou\n|～に ついて||về ~|日本（にほん）の 文化（ぶんか）に ついて 話（はな）します。|Tôi sẽ nói về văn hóa Nhật.|no,nitsuite\n久しぶりですね|ひさしぶりですね|CỬU|lâu rồi không gặp nhỉ|田中（たなか）さん、久（ひさ）しぶりですね。|Anh Tanaka, lâu rồi không gặp nhỉ.|san,neyo\n|～でしょう？||~ đúng không? (xác nhận)|明日（あした） パーティーに 行（い）くでしょう？|Mai anh đi tiệc đúng không?|ni_dest,deshou\n|もちろん||tất nhiên|「来（き）ますか。」「もちろん 行（い）きます。」|\"Anh đến không?\" — \"Tất nhiên rồi.\"|ka\n～でも飲みませんか|～でものみませんか|ẨM|uống ~ hay gì đó không? (rủ nhẹ nhàng)|コーヒーでも 飲（の）みませんか。|Đi uống cà phê hay gì đó không?|demo_ex,masenka\n#22\n着ます|きます|TRƯỚC|mặc (áo)|白（しろ）い シャツを 着（き）て いる 人（ひと）は 田中（たなか）さんです。|Người mặc áo sơ mi trắng là anh Tanaka.|mod,wo,te_iru,wa\n|はきます||mang, mặc (giày, quần)|新（あたら）しい 靴（くつ）を はいて います。|Tôi đang đi đôi giày mới.|wo,te_iru\n|かぶります||đội (mũ)|帽子（ぼうし）を かぶって いる 人（ひと）は だれですか。|Người đội mũ là ai vậy?|mod,wo,te_iru,wa,ka\n|かけます||đeo (kính)|眼鏡（めがね）を かけて いる 人（ひと）が 課長（かちょう）です。|Người đeo kính là trưởng phòng.|mod,wo,te_iru,ga_subj\n生まれます|うまれます|SINH|được sinh ra|私（わたし）が 生（う）まれた 町（まち）は 小（ちい）さいです。|Thị trấn nơi tôi sinh ra nhỏ thôi.|mod,wa,adj\n私たち|わたしたち|TƯ|chúng tôi|私（わたし）たちが 住（す）んで いる アパートは 駅（えき）の 近（ちか）くです。|Căn hộ chúng tôi đang sống ở gần ga.|mod,te_iru,wa,no\n帽子|ぼうし|MẠO TỬ|mũ|これは 母（はは）が 買（か）った 帽子（ぼうし）です。|Đây là chiếc mũ mẹ tôi đã mua.|mod,wa,desu\n眼鏡|めがね|NHÃN KÍNH|kính đeo mắt|眼鏡（めがね）を なくしました。|Tôi làm mất kính rồi.|wo,past\n|コート||áo khoác dài|昨日（きのう） 買（か）った コートは 暖（あたた）かいです。|Cái áo khoác mua hôm qua ấm lắm.|mod,wa,adj\n|スーツ||com-lê|昨日（きのう） 買（か）った スーツを 着（き）ます。|Tôi mặc bộ com-lê đã mua hôm qua.|mod,wo,masu\n家賃|やちん|GIA NHẪM|tiền thuê nhà|家賃（やちん）は いくらですか。|Tiền thuê nhà bao nhiêu?|wa,ka\n|アパート||căn hộ|駅（えき）から 近（ちか）い アパートが いいです。|Căn hộ gần ga thì tốt.|mod,kara_made\n和室|わしつ|HÒA THẤT|phòng kiểu Nhật|和室（わしつ）が ある アパートを 探（さが）して います。|Tôi đang tìm căn hộ có phòng kiểu Nhật.|mod,wo,te_iru\n押し入れ|おしいれ|ÁP NHẬP|tủ âm tường (kiểu Nhật)|布団（ふとん）は 押（お）し入（い）れに 入（い）れて ください。|Hãy cất chăn đệm vào tủ âm tường.|wa,ni_dest,te_kudasai\n布団|ふとん|BỐ ĐOÀN|chăn đệm (kiểu Nhật)|布団（ふとん）で 寝（ね）た ことが ありますか。|Anh từng ngủ trên futon chưa?|de,takoto,ka\n|おめでとうございます||chúc mừng|お誕生日（たんじょうび） おめでとうございます。|Chúc mừng sinh nhật.|honor\n～ている人|～ているひと|NHÂN|người đang ~ (bổ nghĩa cho danh từ)|あそこで コーヒーを 飲（の）んで いる 人（ひと）は だれですか。|Người đang uống cà phê đằng kia là ai?|mod,koko,de,wo,te_iru,wa,ka\n～た物|～たもの|VẬT|đồ đã ~ (bổ nghĩa cho danh từ)|これは 日本（にほん）で 買（か）った お土産（みやげ）です。|Đây là quà tôi mua ở Nhật.|mod,kore,wa,de\n～する時間がありません|～するじかんがありません|THỜI GIAN|không có thời gian để ~|朝（あさ） ご飯（はん）を 食（た）べる 時間（じかん）が ありません。|Không có thời gian ăn sáng.|mod,wo,ga_obj\n|どんな～が いいですか||muốn ~ như thế nào?|どんな 部屋（へや）が いいですか。|Anh muốn phòng như thế nào?|dou,ga_subj,ka\n#23\n聞きます|ききます|VĂN|hỏi (ai đó)|わからない とき、先生（せんせい）に 聞（き）きます。|Khi không hiểu, tôi hỏi thầy.|toki,ni_person\n回します|まわします|HỒI|vặn, xoay|この つまみを 回（まわ）すと、音（おと）が 大（おお）きく なります。|Vặn núm này thì âm thanh to lên.|kore,wo,to_cond,naru\n引きます|ひきます|DẪN|kéo|この ドアは 引（ひ）くと、開（あ）きます。|Kéo cửa này thì nó mở.|kore,wa,to_cond\n変えます|かえます|BIẾN|thay đổi|パスワードを 変（か）えました。|Tôi đã đổi mật khẩu.|wo,past\n触ります|さわります|XÚC|chạm|危（あぶ）ないですから、触（さわ）らないで ください。|Nguy hiểm, đừng chạm vào.|reason,naide\n出ます|でます|XUẤT|(tiền thừa, nước) ra|この ボタンを 押（お）すと、お釣（つ）りが 出（で）ます。|Bấm nút này thì tiền thừa sẽ ra.|kore,wo,to_cond,ga_subj\n渡ります|わたります|ĐỘ|băng qua (đường, cầu)|橋（はし）を 渡（わた）ると、右（みぎ）に 銀行（ぎんこう）が あります。|Qua cầu thì bên phải có ngân hàng.|wo,to_cond,aru\n曲がります|まがります|KHÚC|rẽ|二（ふた）つ目（め）の 角（かど）を 左（ひだり）へ 曲（ま）がると、駅（えき）が あります。|Rẽ trái ở góc thứ hai thì có ga.|no,wo,e,to_cond\nお湯|おゆ|THANG|nước nóng|この ボタンを 押（お）すと、お湯（ゆ）が 出（で）ます。|Bấm nút này thì nước nóng chảy ra.|kore,wo,to_cond,ga_subj\n音|おと|ÂM|âm thanh|音（おと）が 小（ちい）さい とき、ここを 回（まわ）して ください。|Khi âm thanh nhỏ, hãy vặn chỗ này.|toki,ga_subj,adj,koko,wo,te_kudasai\n故障|こしょう|CỐ CHƯỚNG|hỏng hóc|エアコンが 故障（こしょう）して います。|Điều hòa đang bị hỏng.|ga_subj,te_iru\n道|みち|ĐẠO|đường|道（みち）が わからない とき、地図（ちず）を 見（み）ます。|Khi không biết đường, tôi xem bản đồ.|toki,ga_obj,wo\n交差点|こうさてん|GIAO SAI ĐIỂM|giao lộ, ngã tư|次（つぎ）の 交差点（こうさてん）を 右（みぎ）へ 曲（ま）がって ください。|Rẽ phải ở giao lộ tiếp theo.|no,wo,e,te_kudasai\n信号|しんごう|TÍN HIỆU|đèn giao thông|信号（しんごう）が 赤（あか）の とき、渡（わた）っては いけません。|Khi đèn đỏ không được băng qua đường.|toki,tewa\n角|かど|GIÁC|góc (đường)|角（かど）に コンビニが あります。|Ở góc đường có cửa hàng tiện lợi.|aru\n橋|はし|KIỀU|cây cầu|あの 橋（はし）を 渡（わた）って ください。|Hãy đi qua cây cầu kia.|kore,wo,te_kudasai\n駐車場|ちゅうしゃじょう|TRÚ XA TRƯỜNG|bãi đỗ xe|駐車場（ちゅうしゃじょう）は ビルの 後（うし）ろに あります。|Bãi đỗ xe ở phía sau tòa nhà.|wa,no,aru\n～目|～め|MỤC|thứ ~ (二（ふた）つ目（め） = cái thứ 2)|二（ふた）つ目（め）の 信号（しんごう）を 左（ひだり）へ 曲（ま）がって ください。|Rẽ trái ở đèn thứ hai.|no,wo,e,te_kudasai\nお正月|おしょうがつ|CHÍNH NGUYỆT|Tết (năm mới)|お正月（しょうがつ）に 何（なに）を しますか。|Tết anh làm gì?|ni_time,wo,ka\n建物|たてもの|KIẾN VẬT|tòa nhà|あの 大（おお）きい 建物（たてもの）は 何（なん）ですか。|Tòa nhà lớn kia là gì vậy?|kore,adj,wa,ka\n|サイズ||cỡ|もっと 大（おお）きい サイズは ありますか。|Có cỡ to hơn không?|adj,wa,ka\n|～とき||khi ~|子（こ）どもの とき、よく 川（かわ）で 泳（およ）ぎました。|Hồi nhỏ tôi hay bơi ở sông.|toki,de,past\n|～と、～||hễ ~ thì ~ (kết quả tất yếu)|右（みぎ）へ 曲（ま）がると、郵便局（ゆうびんきょく）が あります。|Rẽ phải thì sẽ thấy bưu điện.|e,to_cond,aru\n#24\n|くれます||cho (người khác cho mình)|友達（ともだち）が 誕生日（たんじょうび）に 花（はな）を くれました。|Bạn tặng hoa cho tôi vào sinh nhật.|ga_subj,ni_time,wo,kureru,past\n直します|なおします|TRỰC|sửa|田中（たなか）さんが 日本語（にほんご）の 作文（さくぶん）を 直（なお）して くれました。|Anh Tanaka đã sửa bài văn tiếng Nhật giúp tôi.|no,wo,kureru,past\n連れて行きます|つれていきます|LIÊN HÀNH|dẫn (ai) đi|子（こ）どもを 公園（こうえん）へ 連（つ）れて 行（い）きます。|Tôi dẫn con đi công viên.|wo,e\n連れて来ます|つれてきます|LIÊN LAI|dẫn (ai) đến|今度（こんど） 家族（かぞく）を 連（つ）れて 来（き）て ください。|Lần sau hãy dẫn gia đình đến nhé.|wo,te_kudasai\n送ります|おくります|TỐNG|đưa, tiễn (ai đến đâu)|駅（えき）まで 送（おく）りましょうか。|Để tôi đưa anh ra ga nhé?|kara_made,mashouka\n紹介します|しょうかいします|THIỆU GIỚI|giới thiệu|友達（ともだち）に 日本人（にほんじん）の 友達（ともだち）を 紹介（しょうかい）して もらいました。|Tôi được bạn giới thiệu một người bạn Nhật.|ni_person,no,wo,morau,past\n案内します|あんないします|ÁN NỘI|hướng dẫn, dẫn đường|田中（たなか）さんが 町（まち）を 案内（あんない）して くれました。|Anh Tanaka đã dẫn tôi đi tham quan thị trấn.|wo,kureru,past\n説明します|せつめいします|THUYẾT MINH|giải thích|使（つか）い方（かた）を 説明（せつめい）して ください。|Hãy giải thích cách dùng.|wo,te_kudasai\n|いれます||pha (cà phê, trà)|コーヒーを いれましょうか。|Tôi pha cà phê nhé?|wo,mashouka\n|おじいさん||ông (của người khác); ông cụ|おじいさんに 本（ほん）を 読（よ）んで あげます。|Tôi đọc sách cho ông cụ nghe.|ni_person,wo,ageru\n|おばあさん||bà (của người khác); bà cụ|おばあさんの 荷物（にもつ）を 持（も）って あげました。|Tôi đã xách đồ giúp bà cụ.|no,wo,ageru,past\n準備|じゅんび|CHUẨN BỊ|chuẩn bị|友達（ともだち）に パーティーの 準備（じゅんび）を 手伝（てつだ）って もらいました。|Tôi được bạn giúp chuẩn bị bữa tiệc.|ni_person,no,wo,morau,past\n意味|いみ|Ý VỊ|ý nghĩa|田中（たなか）さんが 言葉（ことば）の 意味（いみ）を 教（おし）えて くれました。|Anh Tanaka đã giảng nghĩa từ cho tôi.|no,wo,kureru,past\nお菓子|おかし|QUẢ TỬ|bánh kẹo|これは 母（はは）が 作（つく）って くれた お菓子（かし）です。|Đây là bánh mẹ làm cho tôi.|mod,kureru,kore,wa\n全部|ぜんぶ|TOÀN BỘ|toàn bộ|全部（ぜんぶ） 食（た）べました。|Tôi ăn hết rồi.|past\n自分で|じぶんで|TỰ PHÂN|tự mình|自分（じぶん）で 作（つく）りました。|Tôi tự làm đấy.|de,past\n|ほかに||ngoài ra|ほかに 何（なに）か ありますか。|Ngoài ra còn gì nữa không?|ka\n|～て あげます||làm ~ cho (người khác)|友達（ともだち）に 写真（しゃしん）を 撮（と）って あげました。|Tôi chụp ảnh cho bạn.|ni_person,wo,ageru,past\n|～て もらいます||được (ai) làm ~ cho|田中（たなか）さんに 傘（かさ）を 貸（か）して もらいました。|Tôi được anh Tanaka cho mượn ô.|ni_person,wo,morau,past\n|～て くれます||(ai) làm ~ cho mình|母（はは）が セーターを 送（おく）って くれました。|Mẹ đã gửi áo len cho tôi.|wo,kureru,past\n助かります|たすかります|TRỢ|đỡ quá, may quá (khi được giúp)|手伝（てつだ）って くれて、ありがとう。助（たす）かりました。|Cảm ơn đã giúp. Đỡ cho tôi quá.|kureru,past\n#25\n考えます|かんがえます|KHẢO|suy nghĩ|よく 考（かんが）えて から、決（き）めます。|Tôi sẽ suy nghĩ kỹ rồi mới quyết định.|tekara\n着きます|つきます|TRƯỚC|đến nơi|駅（えき）に 着（つ）いたら、電話（でんわ）して ください。|Đến ga thì gọi điện cho tôi nhé.|ni_dest,tara,te_kudasai\n留学します|りゅうがくします|LƯU HỌC|du học|お金（かね）が あったら、日本（にほん）へ 留学（りゅうがく）したいです。|Nếu có tiền tôi muốn đi du học Nhật.|ga_obj,tara,e,tai\n年を取ります|としをとります|NIÊN THỦ|có tuổi, già đi|年（とし）を 取（と）っても、仕事（しごと）を したいです。|Dù có tuổi tôi vẫn muốn làm việc.|wo,temo,tai\n田舎|いなか|ĐIỀN XÁ|quê|田舎（いなか）へ 帰（かえ）ったら、ゆっくり 休（やす）みます。|Về quê thì tôi sẽ nghỉ ngơi thong thả.|e,tara\n大使館|たいしかん|ĐẠI SỨ QUÁN|đại sứ quán|大使館（たいしかん）で ビザを もらいます。|Tôi lấy visa ở đại sứ quán.|de,wo\n|グループ||nhóm|グループで 行（い）ったら、楽（たの）しいですよ。|Đi theo nhóm thì vui lắm đấy.|de,tara,neyo\n|チャンス||cơ hội|チャンスが あったら、日本（にほん）で 働（はたら）きたいです。|Nếu có cơ hội tôi muốn làm việc ở Nhật.|ga_obj,tara,de,tai\n億|おく|ỨC|trăm triệu|1億円（いちおくえん） あったら、何（なに）を しますか。|Nếu có 100 triệu yên anh sẽ làm gì?|tara,wo,ka\n|もし||nếu|もし 雨（あめ）が 降（ふ）ったら、行（い）きません。|Nếu trời mưa tôi sẽ không đi.|ga_subj,tara\n|いくら～ても||dù ~ bao nhiêu đi nữa|いくら 考（かんが）えても、わかりません。|Nghĩ mãi vẫn không hiểu.|temo\n転勤|てんきん|CHUYỂN CẦN|chuyển công tác|来月（らいげつ） 大阪（おおさか）へ 転勤（てんきん）します。|Tháng sau tôi chuyển công tác về Osaka.|e\n|～たら||nếu ~ / sau khi ~|暇（ひま）だったら、遊（あそ）びに 来（き）て ください。|Nếu rảnh thì đến chơi nhé.|tara,purpose,te_kudasai\n|～ても||dù ~ cũng|雨（あめ）が 降（ふ）っても、行（い）きます。|Dù mưa tôi vẫn đi.|ga_subj,temo\n一杯飲みましょう|いっぱいのみましょう|NHẤT BÔI ẨM|đi làm một ly đi|仕事（しごと）が 終（お）わったら、一杯（いっぱい） 飲（の）みましょう。|Xong việc thì đi làm một ly nhé.|ga_subj,tara,mashou\nいろいろお世話になりました|いろいろおせわになりました|THẾ THOẠI|cảm ơn anh chị đã giúp đỡ nhiều|部長（ぶちょう）、いろいろ お世話（せわ）に なりました。|Thưa trưởng bộ phận, cảm ơn anh đã giúp đỡ tôi nhiều.|\n頑張ります|がんばります|NGOAN TRƯƠNG|cố gắng|日本語（にほんご）の 勉強（べんきょう）、頑張（がんば）って ください。|Cố gắng học tiếng Nhật nhé.|no,te_kudasai\nどうぞお元気で|どうぞおげんきで|NGUYÊN KHÍ|chúc anh chị mạnh khỏe (khi chia tay)|じゃ、どうぞ お元気（げんき）で。|Vậy chúc anh luôn mạnh khỏe.|honor\n";
const INT = [0, 1, 3, 7, 14, 30];
const KEY = 'n5-srs-v1';
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const FURI = /((?:[0-9,]+か?)?[一-鿿々]+)（([ぁ-ゖー]+)）/g;
const ruby = s => esc(s).replace(FURI, '<ruby>$1<rt>$2</rt></ruby>');
/* Văn bản cho giọng đọc: đổi kanji sang kana để đọc đúng, nhưng giữ kanji sau chữ số (4時 → よじ, không phải よんじ) */
const readOf = s => s.replace(FURI, '$2');
const KT = {};
'あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo ぁa ぃi ぅu ぇe ぉo ゃya ゅyu ょyo ゎwa'.split(' ').forEach(t => { KT[t[0]] = t.slice(1); });
const hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
// chữ, số, dấu phẩy chấm toàn góc (bộ gõ tiếng Nhật hay ra) → nửa góc
const nuaGoc = s => s.replace(/[０-９Ａ-Ｚａ-ｚ，．－]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
// âm ngoại lai viết bằng chữ nhỏ (パーティー = paatii). cu = cách ghép rời của bản trước (paateii): vẫn nhận khi gõ và tra cứu
const GHEP = { てぃ: 'ti', でぃ: 'di', とぅ: 'tu', どぅ: 'du', ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo', うぃ: 'wi', うぇ: 'we', うぉ: 'wo', ちぇ: 'che', しぇ: 'she', じぇ: 'je' };
function romaji(s, cu) {
  s = hira(s); let o = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i], n = s[i + 1];
    if (c === 'っ') { const nx = !cu && GHEP[s.slice(i + 1, i + 3)] || KT[n] || ''; o += nx.startsWith('ch') ? 't' : (nx[0] || ''); continue; }
    if (c === 'ー') { const m = o.match(/[aeiou]$/); o += m ? m[0] : ''; continue; }
    if (!cu && GHEP[c + n]) { o += GHEP[c + n]; i++; continue; }
    let r = KT[c];
    if (r === undefined) { o += c; continue; }
    if (n === 'ゃ' || n === 'ゅ' || n === 'ょ') { const v = {'ゃ':'a','ゅ':'u','ょ':'o'}[n]; r = /^(shi|chi|ji)$/.test(r) ? r.slice(0, -1) + v : r.slice(0, -1) + 'y' + v; i++; }
    if (c === 'ん' && n && /^[aiueoy]/.test(KT[n] || 'x')) r = "n'";
    o += r;
  }
  return o;
}
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');

const W = [];
let L = 0;
RAW.split('\n').forEach(line => {
  if (!line.trim()) return;
  if (line[0] === '#') { L = +line.slice(1); return; }
  const p = line.split('|');
  const w = { l: L, k: p[0], r: p[1] || p[0], hv: p[2], m: p[3], ex: p[4], vi: p[5], tags: (p[6] || '').split(',').filter(Boolean) };
  w.id = L + ':' + (w.k || w.r);
  w.ro = romaji(w.r);
  w.roCu = romaji(w.r, true);
  w.s = norm([w.k, hira(w.r), w.ro, w.ro.replace(/[\s']/g, ''), w.hv, w.m].join(' '));
  W.push(w);
});
{ const seen = new Set(); W.forEach(w => { const k = w.k + '|' + w.r + '|' + w.m; if (seen.has(k)) w.dup = true; else seen.add(k); }); }
const byId = Object.fromEntries(W.map(w => [w.id, w]));
const MAXL = Math.max(...W.map(w => w.l));

/* Ngữ pháp: nhãn được gán thủ công cho từng câu ví dụ */
const G = [
  ['wa', 1, '～は ～です', 'は (đọc là "wa") đánh dấu chủ đề câu — điều mà câu nói về. わたしは ナムです = Tôi là Nam.'],
  ['desu', 1, 'N／tính từ + です', 'です đặt cuối câu danh từ, tính từ để lịch sự. Phủ định: じゃ ありません; quá khứ: でした.'],
  ['neg', 1, '～じゃ ありません', 'Phủ định của です: "không phải là". Trang trọng hơn: ～では ありません.'],
  ['ka', 1, '～か (câu hỏi)', 'Thêm か vào cuối câu là thành câu hỏi, không cần đảo trật tự từ. Lên giọng ở cuối câu.'],
  ['mo', 1, '～も', 'も = "cũng", đứng thay cho は／が／を. わたしも がくせいです = Tôi cũng là sinh viên.'],
  ['no', 1, 'N1 の N2', 'の nối 2 danh từ: "N2 của N1" hoặc "N2 về N1". かいしゃの くるま = xe của công ty. Danh từ phía sau có thể lược: わたしのです = (cái) của tôi.'],
  ['san', 1, '～さん', 'Gắn sau tên người khác để tỏ lịch sự. Không dùng với tên của chính mình.'],
  ['honor', 1, 'お～／ご～ (lịch sự)', 'Thêm お／ご trước danh từ thuộc về người nghe để tỏ lịch sự: おなまえ, おくに, ごかぞく, おげんき.'],
  ['kore', 2, 'これ／それ／あれ・この／その／あの', 'これ／それ／あれ đứng một mình (cái này / đó / kia); この／その／あの phải đi kèm danh từ: この かさ. こ: gần người nói, そ: gần người nghe, あ: xa cả hai.'],
  ['koko', 3, 'ここ／そこ／あそこ・どこ', 'Chỉ nơi chốn: chỗ này / đó / kia / ở đâu. Lịch sự hơn: こちら／そちら／あちら／どちら.'],
  ['kudasai', 3, 'N を ください', 'Xin / gọi một món đồ: これを ください (cho tôi cái này). Trong hội thoại ở quán, を thường được lược.'],
  ['masu', 4, '～ます／～ません', 'Đuôi lịch sự của động từ: ます (hiện tại, thói quen, tương lai), ません (phủ định).'],
  ['past', 4, '～ました／～ませんでした', 'Quá khứ của động từ lịch sự: ました (đã làm), ませんでした (đã không làm).'],
  ['ni_time', 4, '(thời điểm) に', 'Đặt に sau giờ, ngày, tháng cụ thể: 6じに おきます (dậy lúc 6 giờ); với thứ trong tuần có thể dùng hoặc lược に. Không dùng に với きょう, あした, まいにち, らいしゅう.'],
  ['kara_made', 4, '～から ～まで', 'から = từ, まで = đến (thời gian, nơi chốn). Có thể dùng riêng từng từ: えきまで = đến ga.'],
  ['neyo', '4–5', '～ね／～よ (cuối câu)', 'ね: tìm sự đồng cảm, như "nhỉ". よ: báo cho người nghe điều họ chưa biết, như "đấy". Người Nhật dùng rất nhiều khi nói chuyện.'],
  ['e', 5, '(nơi chốn) へ いきます／きます／かえります', 'へ (đọc là "e") chỉ hướng di chuyển: きょうとへ いきます (đi Kyoto).'],
  ['de', '5–6', '～で', 'で chỉ: phương tiện, cách thức (でんしゃで = bằng tàu, にほんごで = bằng tiếng Nhật); nơi diễn ra hành động (えきで あいます = gặp ở ga); số người làm cùng (みんなで, ひとりで); tổng cộng (ぜんぶで).'],
  ['to', 5, 'N と (và / cùng với)', 'と nối danh từ ("A và B") hoặc chỉ người cùng làm ("cùng với"): ともだちと いきます.'],
  ['wo', 6, '～を + động từ', 'を (đọc là "o") đánh dấu tân ngữ trực tiếp: パンを たべます = ăn bánh mì. Với động từ di chuyển, を chỉ nơi đi qua: こうえんを さんぽします, しんごうを みぎへ まがります.'],
  ['masenka', 6, '～ませんか', 'Rủ rê lịch sự, tôn trọng ý người nghe: "cùng ~ không?". いっしょに のみませんか.'],
  ['mashou', 6, '～ましょう', '"Cùng ~ nào": đề nghị hoặc đồng ý làm cùng nhau.'],
  ['ni_person', 7, '(người) に + あげます／もらいます／かします／あいます…', 'に chỉ người nhận hoặc nguồn: ともだちに あげます (tặng bạn), たなかさんに もらいます (nhận từ anh Tanaka), ともだちに あいます (gặp bạn), せんせいに ききます (hỏi thầy).'],
  ['mou', 7, 'もう ～ました／まだです', 'もう + quá khứ = "đã ~ rồi". Trả lời phủ định: いいえ、まだです (chưa).'],
  ['adj', 8, 'Tính từ い／な', 'Tính từ い: たかいです → phủ định たかくないです. Tính từ な: しずかです → しずかじゃ ありません; đứng trước danh từ thì thêm な: しずかな まち.'],
  ['adv', '8–9', 'Phó từ chỉ mức độ, tần suất', 'Đứng trước động từ/tính từ: とても = rất; よく = rõ, thường; だいたい = đại khái; たくさん = nhiều; すこし = một chút. あまり, ぜんぜん đi với phủ định: あまり たかくないです (không đắt lắm), ぜんぜん わかりません (hoàn toàn không hiểu).'],
  ['gabut', 8, '～が、～ (nhưng)', 'Nối 2 vế trái ngược: むずかしいですが、おもしろいです. Cụm しつれいですが dùng để mở lời lịch sự.'],
  ['dou', 8, 'どう／どんな', 'どう = thế nào (hỏi cảm nhận, ý kiến); どんな + danh từ = "~ như thế nào".'],
  ['ga_obj', 9, '～が すき／じょうず／わかります／あります', 'Với từ chỉ cảm xúc, khả năng, sở hữu, sự tồn tại (すき, じょうず, わかります, できます, あります), đối tượng đi với が chứ không dùng を: にほんごが わかります.'],
  ['chotto', 6, 'ちょっと… (từ chối khéo)', 'Bỏ lửng câu bằng ちょっと… là cách từ chối lịch sự kiểu Nhật, không cần nói thẳng "không".'],
  ['reason', 9, '～から (lý do)', 'Mệnh đề + から = "vì…". Lý do đứng trước, kết quả sau: ようじが ありますから、かえります. ですから đầu câu = "vì vậy".'],
  ['ga_subj', '9–16', 'N が (chủ ngữ)', 'が đánh dấu chủ ngữ khi nêu thông tin mới, sau từ để hỏi (なにが, だれが, どれが), và trong mẫu "N1 は N2 が tính từ": おとうとは せが たかいです (em trai tôi cao).'],
  ['aru', 10, '(nơi) に N が あります／います', 'あります: có đồ vật, cây cối; います: có người, động vật. Nơi chốn đi với に: えきの まえに ぎんこうが あります.'],
  ['counter', 11, 'Số lượng + động từ', 'Lượng từ đứng ngay trước động từ, không cần trợ từ: りんごを みっつ ください, こどもが ふたり います.'],
  ['period', 11, 'Khoảng thời gian, ぐらい, かかります', 'じかん, しゅうかん, かげつ, ねん chỉ khoảng thời gian; ぐらい = khoảng; かかります = mất (thời gian, tiền).'],
  ['freq', 11, 'Khoảng thời gian に ～回', 'Tần suất: 1しゅうかんに 2かい = mỗi tuần 2 lần; いちにち 3かい = ngày 3 lần.'],
  ['dake', 11, '～だけ', '"Chỉ ~": やすみは にちようびだけです.'],
  ['adj_past', 12, 'Tính từ, danh từ ở quá khứ', 'Tính từ い: たのしい → たのしかったです. Tính từ な và danh từ: ひまでした, あめでした.'],
  ['comp', 12, 'より／どちらが／～の ほうが', 'A は B より ～ = A ~ hơn B. Hỏi chọn 1 trong 2: A と B と どちらが ～ですか. Trả lời: B の ほうが ～.'],
  ['ichiban', 12, 'いちばん ～', '"Nhất": せかいで いちばん たかい やま. Với vị trí: いちばん うえ = trên cùng.'],
  ['hoshii', 13, '～が ほしいです', 'Muốn có (đồ vật). Chỉ nói về mong muốn của mình, tránh hỏi thẳng người trên.'],
  ['tai', 13, 'V(bỏ ます) + たいです', 'Muốn làm gì: のみたいです (muốn uống). Phủ định: のみたくないです.'],
  ['purpose', 13, 'V(bỏ ます)／N + に いきます', 'Đi đâu để làm gì: のみに いきます (đi uống), かいものに いきます (đi mua sắm).'],
  ['te_kudasai', 14, 'Vて ください', 'Nhờ / yêu cầu lịch sự: まって ください (đợi chút). Thể て: かきます → かいて, のみます → のんで, まちます → まって, します → して.'],
  ['te_iru', '14–15', 'Vて います', 'Bài 14: hành động đang diễn ra (あめが ふって います). Bài 15: trạng thái kết quả, nghề nghiệp, nơi ở (けっこんして います, すんで います).'],
  ['mashouka', 14, 'Vましょうか', '"Để tôi ~ nhé?" (đề nghị giúp): にもつを もちましょうか. Cũng dùng để gợi ý cùng làm: あいましょうか. Đáp: ええ、おねがいします / いいえ、けっこうです.'],
  ['temoii', 15, 'Vても いいですか', 'Xin phép: "tôi ~ được không?". Đáp: ええ、どうぞ / すみません、ちょっと….'],
  ['tewa', 15, 'Vては いけません', 'Cấm đoán: "không được ~". Hay gặp trong nội quy, biển báo.'],
  ['shiru', 15, 'しって います／しりません', '"Biết" dùng しって います. Trả lời phủ định cho câu hỏi しって いますか: いいえ、しりません.'],
  ['te_and', 16, 'Vて、Vて、～', 'Nối nhiều hành động theo thứ tự thời gian; thì của cả câu do động từ cuối quyết định. (Cách dùng て để nêu nguyên nhân học ở Sơ cấp II.)'],
  ['adj_te', 16, 'Tính từ くて／で (nối tính từ)', 'Nối tính từ: わかくて、げんきです (trẻ và khỏe). Tính từ な và danh từ dùng で: しずかで、きれいです.'],
  ['tekara', 16, 'Vて から', '"Sau khi ~ thì ~": nhấn mạnh thứ tự trước sau.'],
  ['ni_dest', 16, '(điểm đến) に のります／つきます／いれます…', 'に chỉ điểm đến hoặc chỗ vật đi vào: でんしゃに のります (lên tàu), えきに つきます (đến ga), コーヒーに さとうを いれます.'],
  ['doyatte', 16, 'どうやって', '"Bằng cách nào": hỏi cách thức, đường đi.'],
  ['naide', 17, 'Vないで ください', '"Đừng ~": のまないで ください. Thể ない: のみます → のまない, たべます → たべない, します → しない, きます → こない.'],
  ['nakereba', 17, 'Vなければ なりません', '"Phải ~": かえさなければ なりません (phải trả lại).'],
  ['nakutemo', 17, 'Vなくても いいです', '"Không ~ cũng được": こなくても いいです.'],
  ['madeni', 17, '～までに', 'Hạn chót "chậm nhất là ~": きんようびまでに = chậm nhất là thứ Sáu. Khác まで (kéo dài liên tục đến lúc đó).'],
  ['dekiru', 18, 'V(từ điển) ことが できます', '"Có thể / biết làm ~". Thể từ điển: のみます → のむ, たべます → たべる, します → する, きます → くる.'],
  ['shumi', 18, 'しゅみは V(từ điển) ことです', 'Nói sở thích bằng động từ: しゅみは きってを あつめる ことです.'],
  ['mae', 18, 'V(từ điển)／N の まえに', '"Trước khi ~": ねる まえに (trước khi ngủ), かいぎの まえに (trước cuộc họp).'],
  ['takoto', 19, 'Vた ことが あります', '"Đã từng ~" (kinh nghiệm). Chưa từng: ～た ことが ありません; nhấn mạnh: いちども ～た ことが ありません.'],
  ['tari', 19, 'Vたり、Vたり します', 'Kể vài hành động tiêu biểu, không theo thứ tự: えいがを みたり、かいものを したり します.'],
  ['naru', 19, '～く／～に なります', '"Trở nên": さむく なりました (trời trở lạnh), じょうずに なりました (giỏi lên).'],
  ['casual', 20, 'Thể thông thường (nói với bạn bè, người thân)', 'Bỏ です／ます: いく？ (đi không?) — うん、いく. Câu hỏi chỉ cần lên giọng, thường bỏ か. Không dùng với người trên, khách hàng.'],
  ['kedo', 20, '～けど', 'Dạng thân mật của が (nhưng): いきたいけど、じかんが ない.'],
  ['nai_invite', 20, 'Vない？ (rủ thân mật)', 'Dạng thân mật của ～ませんか: のみに いかない？ = đi nhậu không?'],
  ['omou', 21, '(thể thông thường) と おもいます', '"Tôi nghĩ là ~". Trước と dùng thể thông thường: あめが ふると おもいます; danh từ / tính từ な ở khẳng định hiện tại thêm だ: べんりだと おもいます.'],
  ['iu', 21, '(thể thông thường) と いいました', 'Thuật lại lời người khác: たなかさんは あした やすむと いいました.'],
  ['deshou', 21, '～でしょう？', 'Xác nhận, mong người nghe đồng ý: "~ đúng không?". Lên giọng ở cuối.'],
  ['nitsuite', 21, '～に ついて', '"Về (chủ đề) ~": ぶんかに ついて はなします.'],
  ['demo_ex', 21, 'N でも (gợi ý nhẹ)', 'N + でも = "~ hay gì đó": gợi ý mềm mỏng, không ép. コーヒーでも のみませんか.'],
  ['mod', 22, 'Mệnh đề bổ nghĩa cho danh từ', 'Động từ / tính từ ở thể thông thường đứng TRƯỚC danh từ để mô tả nó: めがねを かけて いる ひと (người đang đeo kính), きのう かった コート (áo khoác mua hôm qua). Chủ ngữ trong mệnh đề dùng が.'],
  ['toki', 23, '～とき', '"Khi ~": こどもの とき (hồi nhỏ), わからない とき (khi không hiểu), あかの とき (khi đèn đỏ).'],
  ['to_cond', 23, 'V(từ điển)／ない と、～', '"Hễ ~ thì ~": kết quả tất yếu, chỉ đường, cách dùng máy móc. みぎへ まがると、ゆうびんきょくが あります.'],
  ['kureru', 24, 'くれます／Vて くれます', 'Người khác cho / làm giúp MÌNH (hoặc người nhà mình): ははが セーターを おくって くれました.'],
  ['ageru', 24, 'Vて あげます', 'A は B に ～て あげます = A làm việc gì đó cho B (A thường là mình). Tránh nói trực tiếp với người trên vì nghe như ban ơn; dùng ～ましょうか thay thế.'],
  ['morau', 24, 'Vて もらいます', 'B は A に ～て もらいます = B được A làm cho; người nhận là chủ ngữ: (わたしは) たなかさんに かして もらいました.'],
  ['tara', 25, '～たら', '"Nếu ~ / sau khi ~ thì": ついたら、でんわして ください. Dùng cho cả giả định lẫn việc chắc chắn xảy ra.'],
  ['temo', 25, '～ても', '"Dù ~ cũng": あめが ふっても、いきます. Với いくら: いくら かんがえても (dù nghĩ bao nhiêu).']
];
const GM = Object.fromEntries(G.map(g => [g[0], g]));
function grammarOf(w) { return w.tags.map(t => GM[t]).filter(Boolean).sort((x, y) => parseInt(y[1]) - parseInt(x[1])); }
function gramHTML(w) {
  const gs = grammarOf(w);
  if (!gs.length) return '';
  return `<button type="button" class="gbtn" data-a="gram" aria-expanded="false">Ngữ pháp trong câu (${gs.length})</button><div class="gram hide">${gs.map(g => `<div class="gi"><b class="jp">${esc(g[2])}</b> <span class="gl">Bài ${g[1]}</span><p>${esc(g[3])}</p></div>`).join('')}</div>`;
}

/* Chấm đáp án gõ vào */
const kanaKey = s => hira(s).replace(/［な］|\[な\]/g, '').replace(/[\s～〜・、。！？!?「」'’\-／]/g, '').toLowerCase();
const roKey = s => s.toLowerCase().normalize('NFC').replace(/[āâ]/g, 'aa').replace(/[īî]/g, 'ii').replace(/[ūû]/g, 'uu').replace(/[ēê]/g, 'ee').replace(/[ōô]/g, 'oo').replace(/[^a-z]/g, '').replace(/m(?=[bp])/g, 'n').replace(/shi/g, 'si').replace(/sh/g, 'sy').replace(/chi/g, 'ti').replace(/ch/g, 'ty').replace(/tsu/g, 'tu').replace(/fu/g, 'hu').replace(/ji/g, 'zi').replace(/j/g, 'zy').replace(/wo/g, 'o').replace(/ou/g, 'oo').replace(/ei/g, 'ee');
// Mọi dạng viết được của một từ: なん／なに, いい（よい）, tính từ có hoặc không có な
const dangTu = s => s.split('／').concat(s).flatMap(f => /（.+）/.test(f) ? [f, f.replace(/（.+）/, ''), f.match(/（(.+)）/)[1]] : [f]).flatMap(f => f.includes('［な］') ? [f.replace(/［な］/g, ''), f.replace(/［な］/g, 'な')] : [f]);
/* Cách viết chữ Hán thông dụng của từ mà sổ ghi bằng kana (hoặc ghi một cách viết khác): mã từ → các cách viết, cách nhau bằng |.
   Chỉ chữ của đúng từ đó, không chữ hiếm, không chữ của từ đồng âm khác nghĩa. Thêm bài mới thì thêm dòng theo mã từ. */
const HAN = {
  '1:あなた': '貴方|貴女', '1:だれ': '誰', '1:はじめまして': '初めまして',
  '2:かばん': '鞄', '2:どうも ありがとう ございます': 'どうも有難うございます|どうも有り難うございます',
  '3:どこ': '何処', '3:いくら': '幾ら', '3:じゃ、これを ください': 'じゃ、これを下さい',
  '5:どういたしまして': 'どう致しまして',
  '6:ご飯': '御飯', '6:昼ご飯': '昼御飯', '6:コーヒー': '珈琲', '6:いっしょに': '一緒に', '6:いいですね': '良いですね', '6:わかりました': '分かりました|解りました|判りました',
  '7:あげます': '上げます', '7:もらいます': '貰います', '7:かけます': '掛けます', '7:まだ': '未だ', '7:いかがですか': '如何ですか', '7:いただきます': '頂きます|戴きます', '7:ごちそうさまでした': 'ご馳走様でした|御馳走様でした|ご馳走さまでした',
  '8:きれい［な］': '綺麗［な］|奇麗［な］', '8:にぎやか［な］': '賑やか［な］', '8:いい（よい）': '良い', '8:おいしい': '美味しい', '8:あまり～ない': '余り～ない', '8:また いらっしゃって ください': 'また いらっしゃって 下さい',
  '9:わかります': '分かります|解ります|判ります', '9:あります': '有ります', '9:よく': '良く', '9:だいたい': '大体', '9:たくさん': '沢山', '9:子ども': '子供', '9:だめですか': '駄目ですか',
  '10:あります': '有ります|在ります', '10:います': '居ます', '10:いろいろ［な］': '色々［な］', '10:いちばん～': '一番～',
  '11:いくつ': '幾つ', '11:～ぐらい': '～位', '11:かかります': '掛かります', '11:どのくらい': 'どの位', '11:みんな': '皆', '11:かしこまりました': '畏まりました', '11:いってきます／いってらっしゃい': '行ってきます／行ってらっしゃい|行って来ます／行ってらっしゃい',
  '12:すきやき': 'すき焼き|鋤焼き', '12:ただいま': '只今', '12:すごいですね': '凄いですね',
  '13:～ごろ': '～頃', '13:どこか': '何処か',
  '14:つけます': '点けます', '14:まっすぐ': '真っ直ぐ', '14:すぐ': '直ぐ', '14:あとで': '後で',
  '15:～ても いいですか': '～ても 良いですか',
  '16:おなか': 'お腹',
  '17:なくします': '無くします|失くします', '17:～までに': '～迄に', '17:～なくても いいです': '～なくても 良いです',
  '18:できます': '出来ます', '18:～まえに': '～前に', '18:なかなか': '中々', '18:ぜひ': '是非',
  '19:なります': '成ります', '19:だんだん': '段々', '19:もうすぐ': 'もう直ぐ', '19:おかげさまで': 'お陰様で|お陰さまで|おかげ様で', '19:～た ことが あります': '～た 事が あります',
  '20:～くん': '～君', '20:よかったら': '良かったら', '20:いいよ': '良いよ', '20:ごめん': '御免',
  '21:すごい': '凄い', '21:たぶん': '多分', '21:もちろん': '勿論',
  '22:はきます': '履きます|穿きます', '22:かぶります': '被ります', '22:かけます': '掛けます', '22:おめでとうございます': 'お目出度うございます', '22:どんな～が いいですか': 'どんな～が 良いですか',
  '23:～とき': '～時',
  '24:いれます': '淹れます|入れます', '24:おじいさん': 'お爺さん|お祖父さん', '24:おばあさん': 'お婆さん|お祖母さん', '24:ほかに': '他に', '24:～て もらいます': '～て 貰います',
  '25:もし': '若し', '25:いくら～ても': '幾ら～ても' };
const hanCua = w => HAN[w.id] ? HAN[w.id].split('|') : [];
// số gõ thay chữ Hán đếm: 二人 = 2人, 一つ = 1つ (chỉ khi còn chữ đếm đi sau, nên 百 gõ 100 không tính)
const soDem = f => f.replace(/^[一二三四五六七八九](?=[つ人度番])/, c => '一二三四五六七八九'.indexOf(c) + 1);
function checkWord(w, val, opt) {
  val = nuaGoc(val);
  if (opt && opt.kanaOnly && /[一-鿿々]/.test(val)) return false;
  const forms = dangTu(w.r + (/［な］$/.test(w.k) && !/［な］/.test(w.r) ? '［な］' : '')); // sổ ghi 静か［な］ mà cách đọc chỉ ghi しずか
  if (/[a-z]/i.test(val)) { // thói quen bộ gõ: a- là âm dài, nn là ん
    const v = roKey(val.replace(/([aeiou])[-ー―‐]/gi, '$1$1').replace(/nn(?![aeiouy])/gi, 'n'));
    return forms.some(f => [f, f.replace(/は(?=\s|$)/g, 'わ').replace(/へ(?=\s|$)/g, 'え')].some(x => roKey(romaji(x)) === v || roKey(romaji(x, true)) === v));
  }
  const v = kanaKey(val.replace(/([ぁ-ゖァ-ヶー])[-―‐]/g, '$1ー'));
  const chu = (w.k ? dangTu(w.k) : []).concat(hanCua(w).flatMap(dangTu));
  return v.length > 0 && forms.concat(chu, chu.map(soDem)).some(f => kanaKey(f) === v);
}
/* Chấm nghĩa: câu gõ phải ghép được trọn vẹn từ các nghĩa đã ghi của từ, cộng vài từ đệm vô hại. Thừa "không", "chưa" hay từ lạ là sai.
   Gõ có dấu thì so có dấu; gõ hoàn toàn không dấu thì mới bỏ dấu. */
const CO_NHAT = /[ぁ-ヿ一-鿿々]/, SO = { 1: 'một', 2: 'hai', 3: 'ba', 4: 'bốn', 5: 'năm', 6: 'sáu', 7: 'bảy', 8: 'tám', 9: 'chín', ko: 'không', k: 'không' };
// tách thành từ; dấu thanh đưa về cuối từ để "hoà" = "hòa", y ngắn = i để "bác sỹ" = "bác sĩ"
const tachTu = (s, boDau) => s.toLowerCase().normalize('NFC').replace(/th(ứ|u) 4(?!\p{N})/gu, (m, u) => u === 'u' ? 'thu tu' : 'thứ tư').split(/[^\p{L}\p{N}\p{M}]+/u).filter(Boolean).map(t => {
  const d = (SO[t] || t).normalize('NFD'), th = d.match(/[\u0300\u0301\u0303\u0309\u0323]/); t = boDau ? norm(d) : d.replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC');
  return t.replace(/^(qu|[hklmst])y$/, '$1i') + (boDau || !th ? '' : th[0]); });
// Tách nghĩa ở dấu phẩy, chấm phẩy, gạch chéo nằm ngoài ngoặc
const tachNghia = (s, dau) => { const out = ['']; let sau = 0; for (const c of s) { if (c === '(') sau++; if (c === ')') sau--; if (!sau && dau.includes(c)) out.push(''); else out[out.length - 1] += c; } return out; };
// "anh/chị đi đâu" → anh đi đâu, chị đi đâu, anh chị đi đâu
const moGach = s => { const m = s.match(/[^\s\/]+(?:\/[^\s\/]+)+/); if (!m) return [s]; const a = m[0].split('/'), thay = x => s.replace(m[0], () => x), r = [...a, a.join(' ')].map(thay); return !m.index && tachTu(r[0]).length < 3 ? r.concat(a) : r; };
// Cách nói khác cũng đúng nghĩa: từ miền Nam, từ đệm, động từ kèm tân ngữ hay đi cùng. Chỉ thêm cách nói không phải nghĩa của từ khác trong sổ
const GAN = {
  '1:私': 'mình|tớ', '1:あの人': 'người đó|người ấy|anh ấy|cô ấy', '1:病院': 'nhà thương', '1:日本': 'Nhật|nước Nhật|nước Nhật Bản', '1:ベトナム': 'nước Việt Nam', '1:はじめまして': 'rất vui được gặp|rất vui được gặp bạn',
  '2:何': 'gì', '2:傘': 'cây ô|cây dù', '2:かばん': 'túi|cặp sách|giỏ xách', '2:鍵': 'chìa|khóa|cây chìa khóa', '2:車': 'xe|xe hơi', '2:お土産': 'quà lưu niệm|đồ lưu niệm', '2:気持ち': 'tình cảm|cảm giác|tâm trạng', '2:そうです': 'đúng rồi|đúng thế|đúng|phải rồi', '2:違います': 'không đúng|sai|nhầm rồi',
  '3:どこ': 'đâu|nơi nào', '3:家': 'căn nhà|nhà mình', '3:食堂': 'căng tin|căn tin|phòng ăn', '3:受付': 'tiếp tân|quầy tiếp tân', '3:お手洗い': 'toilet|wc|phòng vệ sinh', '3:売り場': 'quầy hàng|nơi bán hàng', '3:いくら': 'giá bao nhiêu', '3:百': 'một trăm|100', '3:千': 'một nghìn|ngàn|một ngàn|1000|1.000', '3:万': 'mười ngàn|vạn|một vạn|10000|10.000|10 nghìn|10 ngàn',
  '4:今': 'hiện tại|hiện giờ|lúc này', '4:半': 'nửa|một nửa', '4:起きます': 'dậy|tỉnh dậy|ngủ dậy', '4:寝ます': 'ngủ', '4:休みます': 'nghỉ ngơi|nghỉ làm|nghỉ học', '4:勉強します': 'học bài|học tập', '4:終わります': 'xong|hết', '4:晩': 'đêm|ban đêm', '4:今日': 'ngày hôm nay|bữa nay', '4:明日': 'mai', '4:昨日': 'ngày hôm qua|bữa qua', '4:毎日': 'hàng ngày|hằng ngày|ngày nào cũng|mọi ngày', '4:休み': 'kỳ nghỉ|ngày lễ', '4:月曜日': 'T2|ngày thứ hai', '4:火曜日': 'T3|ngày thứ ba', '4:水曜日': 'T4|ngày thứ tư', '4:木曜日': 'T5|ngày thứ năm', '4:金曜日': 'T6|ngày thứ sáu', '4:土曜日': 'T7|ngày thứ bảy', '4:日曜日': 'CN|ngày chủ nhật', '4:番号': 'số hiệu',
  '5:来ます': 'tới', '5:帰ります': 'về nhà|đi về|trở về|quay về|về nước', '5:駅': 'ga|ga tàu|ga tàu điện', '5:電車': 'tàu|xe điện|tàu hỏa|xe lửa', '5:地下鉄': 'metro', '5:新幹線': 'tàu siêu tốc', '5:バス': 'xe bus|bus', '5:タクシー': 'tắc xi', '5:歩いて': 'đi bằng chân', '5:友達': 'bạn|người bạn', '5:先週': 'tuần rồi|tuần qua', '5:来週': 'tuần tới', '5:来月': 'tháng tới', '5:来年': 'năm tới|sang năm', '5:誕生日': 'ngày sinh nhật|ngày sinh', '5:いつ': 'bao giờ|lúc nào|chừng nào', '5:どういたしまして': 'không có chi',
  '6:食べます': 'ăn cơm', '6:飲みます': 'uống nước|uống trà|uống bia|uống rượu|uống cà phê|uống thuốc', '6:吸います': 'hút thuốc lá', '6:見ます': 'xem phim|xem tivi|xem ti vi|xem tv', '6:聞きます': 'nghe nhạc|hỏi đường', '6:読みます': 'đọc sách|đọc báo', '6:書きます': 'viết thư|viết chữ|viết bài', '6:買います': 'mua đồ|mua hàng', '6:撮ります': 'chụp hình|chụp hình ảnh', '6:会います': 'gặp bạn|gặp mặt|gặp gỡ|gặp người', '6:昼ご飯': 'bữa trưa|ăn trưa|bữa cơm trưa', '6:卵': 'trứng gà', '6:野菜': 'rau củ|rau cải', '6:果物': 'hoa quả', '6:水': 'nước lọc|nước uống', '6:お茶': 'nước trà|chè|nước chè', '6:コーヒー': 'cafe|cà fê', '6:映画': 'phim ảnh', '6:写真': 'hình|hình ảnh|hình chụp|ảnh chụp', '6:店': 'tiệm|cửa tiệm|quán ăn', '6:いっしょに': 'cùng|với nhau|chung', '6:ちょっと': 'một tí|một ít|chút', '6:いつも': 'luôn luôn|luôn', '6:時々': 'đôi khi|đôi lúc|thi thoảng', '6:それから': 'sau đấy|rồi sau đó|tiếp đó',
  '7:切ります': 'cắt giấy|cắt tóc', '7:送ります': 'gửi thư|gửi đồ|gửi hàng|gửi quà', '7:あげます': 'tặng quà|cho quà', '7:もらいます': 'nhận quà|nhận được', '7:貸します': 'cho mượn tiền|cho mượn sách|cho mượn đồ|cho vay', '7:借ります': 'mượn tiền|mượn sách|mượn đồ|vay|vay tiền', '7:教えます': 'dạy học', '7:花': 'bông|bông hoa', '7:プレゼント': 'món quà|quà cáp', '7:荷物': 'kiện hàng|bưu phẩm', '7:お金': 'tiền bạc', '7:父': 'ba|cha|ba tôi|ba mình|cha tôi|cha mình', '7:母': 'má|má tôi|má mình', '7:お父さん': 'ba|cha|bố của bạn|bố bạn', '7:お母さん': 'má|mẹ của bạn|mẹ bạn', '7:まだ': 'vẫn chưa|vẫn còn',
  '8:きれい［な］': 'xinh|xinh đẹp|sạch sẽ', '8:静か［な］': 'yên lặng|im lặng', '8:にぎやか［な］': 'nhộn nhịp|sôi động|đông đúc', '8:親切［な］': 'tử tế|thân thiện', '8:元気［な］': 'khỏe mạnh|mạnh khỏe', '8:暇［な］': 'rảnh rỗi|nhàn rỗi', '8:便利［な］': 'tiện|thuận tiện|tiện dụng', '8:大きい': 'bự', '8:小さい': 'bé|nhỏ bé', '8:古い': 'cũ kỹ', '8:悪い': 'không tốt|tồi|tồi tệ', '8:暑い': 'nóng nực|nóng bức', '8:寒い': 'rét|trời rét', '8:難しい': 'khó khăn', '8:易しい': 'dễ dàng', '8:高い': 'mắc|mắc tiền|đắt tiền|giá cao', '8:安い': 'giá rẻ|rẻ tiền', '8:忙しい': 'bận rộn', '8:とても': 'rất là|lắm', '8:どう': 'ra sao', '8:仕事': 'việc|việc làm', '8:生活': 'đời sống',
  '9:わかります': 'hiểu được', '9:好き［な］': 'yêu thích|ưa thích', '9:嫌い［な］': 'không thích', '9:上手［な］': 'khéo|tài giỏi', '9:下手［な］': 'không giỏi|kém cỏi|vụng', '9:料理': 'đồ ăn|thức ăn|nấu nướng', '9:飲み物': 'thức uống|nước uống', '9:歌': 'ca khúc|bài ca', '9:音楽': 'nhạc', '9:絵': 'tranh vẽ', '9:漢字': 'kanji|hán tự|chữ kanji', '9:用事': 'công chuyện|việc cần làm', '9:約束': 'hẹn|hứa|lời hẹn', '9:ご主人': 'ông xã', '9:夫': 'ông xã', '9:奥さん': 'bà xã', '9:妻': 'bà xã', '9:子ども': 'trẻ em|đứa trẻ|em bé|đứa bé|trẻ nhỏ|con nít|con cái', '9:よく': 'thường|hay', '9:だいたい': 'hầu hết|phần lớn', '9:たくさん': 'rất nhiều', '9:少し': 'một ít|một tí|chút|chút ít', '9:どうして': 'vì sao|sao', '9:残念です': 'tiếc|đáng tiếc|thật đáng tiếc|thật tiếc',
  '10:いろいろ［な］': 'đa dạng|đủ loại|nhiều thứ', '10:男の人': 'nam giới', '10:女の人': 'nữ giới', '10:物': 'vật|đồ', '10:箱': 'thùng', '10:ビル': 'cao ốc|nhà cao tầng|tòa nhà cao tầng', '10:喫茶店': 'tiệm cà phê|quán nước|quán cafe', '10:本屋': 'nhà sách|tiệm sách|cửa hàng sách', '10:乗り場': 'bến xe|điểm lên xe|nơi lên xe', '10:隣': 'kế bên|sát bên|cạnh|cạnh bên', '10:近く': 'gần đó|lân cận', '10:間': 'khoảng giữa|chính giữa', '10:いちばん～': 'số một', '10:前': 'trước mặt|đằng trước mặt', '10:後ろ': 'sau lưng',
  '11:一つ': 'một', '11:いくつ': 'mấy|bao nhiêu cái', '11:どのくらい': 'mất bao lâu|khoảng bao lâu', '11:全部で': 'tất cả|tất cả là|tổng cộng là', '11:みんな': 'tất cả', '11:兄弟': 'anh em|anh chị em ruột', '11:兄': 'anh tôi|anh ruột', '11:姉': 'chị tôi|chị ruột', '11:外国': 'ngoại quốc', '11:切手': 'tem thư', '11:封筒': 'bì thư|bao thư|phong thư', '11:航空便': 'gửi máy bay|gửi bằng máy bay|gửi bằng đường hàng không', '11:船便': 'gửi bằng đường biển|gửi tàu',
  '12:簡単［な］': 'dễ dàng', '12:速い': 'nhanh chóng|mau', '12:遅い': 'trễ', '12:少ない': 'không nhiều', '12:暖かい': 'ấm áp', '12:涼しい': 'mát mẻ', '12:海': 'bãi biển', '12:空港': 'phi trường', '12:パーティー': 'tiệc|buổi tiệc|liên hoan', '12:試験': 'bài thi|cuộc thi', '12:すきやき': 'lẩu bò|sukiyaki', '12:どちらも': 'cả hai cái|cái nào cũng', '12:ただいま': 'con về rồi|tôi đã về', '12:疲れました': 'mệt|mệt mỏi|tôi mệt rồi',
  '13:欲しい': 'muốn', '13:遊びます': 'đi chơi|vui chơi', '13:泳ぎます': 'bơi lội|đi bơi', '13:迎えます': 'đi đón|đón khách|đón người|đón bạn', '13:結婚します': 'cưới|lấy vợ|lấy chồng|cưới vợ|lập gia đình', '13:買い物します': 'đi mua sắm|mua đồ|đi mua đồ', '13:食事します': 'ăn cơm|ăn uống|dùng cơm', '13:散歩します': 'đi dạo bộ|dạo|dạo bộ|tản bộ', '13:広い': 'rộng rãi|rộng lớn', '13:狭い': 'chật chội', '13:プール': 'hồ bơi', '13:川': 'dòng sông', '13:釣り': 'đi câu|đi câu cá', '13:どこか': 'ở đâu đó|nơi nào đó|chỗ nào đó', '13:喉が渇きました': 'khát|khát rồi|khô họng|khát nước rồi', '13:お腹がすきました': 'đói|đói rồi|đói bụng rồi', '13:定食': 'suất ăn|phần ăn|cơm phần', '13:別々に': 'riêng|tính riêng|riêng biệt', '13:会議': 'họp|buổi họp',
  '14:つけます': 'bật điện|bật tivi|bật ti vi|bật tv|bật quạt|bật máy lạnh|mở đèn|mở điện|mở tivi|mở máy lạnh', '14:消します': 'tắt đèn|tắt điện|tắt tivi|tắt ti vi|tắt tv|tắt quạt|tắt máy lạnh|tắt điều hòa|tắt máy|xóa|xóa đi', '14:開けます': 'mở cửa|mở cửa sổ|mở nắp|mở hộp', '14:閉めます': 'đóng cửa|đóng cửa sổ|đóng nắp', '14:急ぎます': 'vội vàng|vội vã|gấp', '14:待ちます': 'chờ|chờ đợi|đợi xe|đợi bạn|chờ xe', '14:持ちます': 'mang theo|cầm đồ|mang đồ|xách', '14:取ります': 'lấy đồ', '14:手伝います': 'giúp|phụ giúp', '14:呼びます': 'gọi taxi|gọi xe|gọi tên|gọi người', '14:使います': 'dùng|xài', '14:止めます': 'ngừng|đậu xe|đỗ xe', '14:曲がります': 'quẹo|rẽ phải|rẽ trái|quẹo phải|quẹo trái', '14:降ります': 'tuyết rơi', '14:コピーします': 'sao chép|phô tô|copy|photocopy', '14:見せます': 'cho coi', '14:まっすぐ': 'đi thẳng', '14:ゆっくり': 'từ từ', '14:すぐ': 'ngay lập tức|lập tức|liền', '14:あとで': 'lát sau|tí nữa|chút nữa|để sau', '14:もう少し': 'một chút nữa|thêm một chút', '14:お釣り': 'tiền thối|tiền thối lại',
  '15:置きます': 'đặt xuống|để xuống|để đồ', '15:作ります': 'tạo ra|làm bánh|làm đồ ăn|nấu cơm', '15:売ります': 'bán hàng|bán đồ', '15:知ります': 'quen biết', '15:住みます': 'sinh sống|cư trú', '15:勤めます': 'làm việc ở công ty|làm việc tại công ty', '15:カタログ': 'catalog', '15:時刻表': 'bảng giờ', '15:服': 'áo quần|đồ', '15:歯医者': 'bác sĩ nha khoa|bác sĩ răng|nha khoa', '15:独身': 'còn độc thân|chưa kết hôn|chưa lập gia đình', '15:思い出します': 'nhớ ra', '15:高校': 'trung học phổ thông|trường trung học phổ thông|thpt',
  '16:乗ります': 'đi xe|đi tàu|lên xe buýt|lên máy bay|đi xe buýt', '16:降ります': 'xuống xe buýt|xuống máy bay', '16:乗り換えます': 'đổi xe|chuyển tàu', '16:浴びます': 'tắm rửa|tắm vòi hoa sen', '16:入れます': 'bỏ vào|đưa vào|để vào|đút vào|bỏ vô|cho vô', '16:出します': 'đưa ra|nộp bài|gửi thư|đổ rác', '16:下ろします': 'rút tiền mặt', '16:押します': 'nhấn|bấm nút|ấn nút|nhấn nút|đẩy', '16:見学します': 'tham quan', '16:若い': 'trẻ tuổi|trẻ trung', '16:背が高い': 'cao ráo', '16:体': 'thân thể', '16:顔': 'khuôn mặt|gương mặt', '16:足': 'bàn chân', '16:サービス': 'phục vụ', '16:どうやって': 'làm sao|làm cách nào',
  '17:覚えます': 'ghi nhớ|học thuộc|thuộc lòng|nhớ từ vựng', '17:忘れます': 'bỏ quên|quên mất|quên đồ', '17:なくします': 'đánh mất|làm mất đồ|mất đồ', '17:払います': 'thanh toán|chi trả|đóng tiền', '17:返します': 'hoàn trả|trả lại tiền|trả lại sách|trả sách|trả đồ', '17:出かけます': 'đi ra ngoài|ra khỏi nhà', '17:脱ぎます': 'cởi áo|cởi đồ|cởi dép|cởi áo khoác', '17:心配します': 'lo|lo âu', '17:残業します': 'tăng ca|làm ngoài giờ', '17:お風呂': 'phòng tắm|tắm bồn', '17:大切［な］': 'quý giá|quý trọng', '17:大丈夫［な］': 'ổn thôi|không sao đâu|không vấn đề gì', '17:熱': 'cơn sốt|phát sốt', '17:病気': 'ốm|bị ốm|bệnh tật', '17:風邪': 'cảm cúm|bị cảm cúm', '17:喉': 'cổ họng', '17:ですから': 'vì thế|cho nên|do đó|vì vậy nên', '17:どうしましたか': 'bạn bị làm sao|bị sao vậy|bạn bị sao vậy', '17:お大事に': 'mau khỏe nhé|giữ gìn sức khỏe|chúc mau khỏi bệnh',
  '18:洗います': 'rửa tay|rửa mặt|rửa chén|rửa bát|rửa xe|rửa rau', '18:弾きます': 'chơi đàn|đánh đàn|đàn|gảy đàn|chơi piano|chơi guitar|đánh piano', '18:歌います': 'ca hát|hát bài hát', '18:集めます': 'sưu tập|gom|thu gom|sưu tầm tem', '18:捨てます': 'bỏ|vứt rác|vứt bỏ|vứt đi|đổ rác|bỏ rác', '18:運転します': 'lái ô tô|lái xe hơi|chạy xe', '18:予約します': 'đặt chỗ|đặt phòng|đặt bàn|đặt vé|đặt chỗ trước|đặt vé trước', '18:日記': 'sổ nhật ký', '18:社長': 'tổng giám đốc|giám đốc công ty', '18:動物': 'con vật|thú vật', '18:本当ですか': 'thật à|thật hả|thật sao|có thật không',
  '19:登ります': 'trèo|trèo núi|leo lên', '19:泊まります': 'trọ|ở trọ|nghỉ lại|ngủ lại|ở lại', '19:掃除します': 'dọn|quét dọn|lau dọn|dọn phòng|dọn nhà|dọn dẹp phòng|dọn dẹp nhà cửa', '19:洗濯します': 'giặt|giặt đồ|giặt quần áo', '19:なります': 'thành', '19:強い': 'mạnh mẽ', '19:弱い': 'yếu ớt|yếu đuối', '19:調子': 'trạng thái|tình trạng sức khỏe', '19:練習': 'tập luyện|luyện|tập|thực hành', '19:ゴルフ': 'golf|đánh golf|chơi golf', '19:相撲': 'đấu vật|vật sumo|môn sumo', '19:一度も': 'chưa một lần|chưa bao giờ|chưa từng', '19:だんだん': 'dần', '19:もうすぐ': 'sắp|sắp đến|sắp tới', '19:乾杯': 'cạn chén|nâng ly', '19:ダイエット': 'giảm cân', '19:無理［な］': 'không thể được|bất khả thi',
  '20:要ります': 'cần thiết|cần có', '20:調べます': 'tra từ điển|tìm hiểu thông tin|điều tra', '20:修理します': 'sửa chữa máy|sửa máy|sửa xe', '20:僕': 'tớ|mình', '20:うん': 'ừm', '20:言葉': 'từ|từ vựng|lời nói', '20:着物': 'áo kimono', '20:ビザ': 'thị thực', '20:初め': 'ban đầu|đầu', '20:終わり': 'cuối cùng|phần cuối', '20:この間': 'hôm nọ|bữa trước|mới đây', '20:いいよ': 'được|được chứ|đồng ý',
  '21:思います': 'nghĩ là|nghĩ rằng|cho rằng', '21:言います': 'nói là|nói rằng', '21:足ります': 'đủ rồi', '21:勝ちます': 'chiến thắng|thắng trận', '21:負けます': 'thua cuộc|thua trận', '21:役に立ちます': 'hữu ích|giúp ích', '21:無駄［な］': 'phí|phí phạm|vô ích', '21:不便［な］': 'không tiện|không tiện lợi|không thuận tiện', '21:同じ': 'giống|như nhau', '21:すごい': 'tuyệt vời|ghê gớm', '21:試合': 'trận|thi đấu', '21:意見': 'quan điểm', '21:交通': 'đi lại', '21:最近': 'dạo gần đây|thời gian gần đây', '21:たぶん': 'chắc là', '21:本当に': 'thực sự|thật', '21:もちろん': 'đương nhiên|dĩ nhiên', '21:久しぶりですね': 'lâu quá không gặp|đã lâu không gặp|lâu ngày không gặp',
  '22:着ます': 'mặc đồ|mặc quần áo|mặc áo sơ mi|mặc áo khoác', '22:はきます': 'đi giày|đi dép|mang dép|mang tất|mang vớ|đi tất|mặc váy|xỏ giày', '22:かぶります': 'đội nón|đội mũ bảo hiểm|đội nón bảo hiểm', '22:かけます': 'đeo mắt kính|đeo kính mắt|mang kính', '22:生まれます': 'ra đời|chào đời', '22:私たち': 'chúng ta|chúng mình|bọn mình|tụi mình', '22:帽子': 'nón', '22:眼鏡': 'kính|mắt kính|kính mắt|kính cận|mắt kiếng|kiếng', '22:スーツ': 'âu phục|vest|bộ vest|đồ vest', '22:家賃': 'tiền nhà|tiền trọ|tiền phòng', '22:アパート': 'chung cư|nhà trọ|căn hộ chung cư', '22:和室': 'phòng Nhật', '22:押し入れ': 'tủ tường', '22:布団': 'chăn nệm|chăn|nệm|mền|đệm', '22:おめでとうございます': 'xin chúc mừng|chúc mừng bạn',
  '23:聞きます': 'hỏi đường', '23:回します': 'quay|vặn nút|xoay nút', '23:引きます': 'kéo cửa|kéo dây', '23:触ります': 'sờ|đụng|chạm vào|sờ vào|đụng vào', '23:出ます': 'chảy ra|đi ra', '23:渡ります': 'sang đường', '23:曲がります': 'quẹo|rẽ phải|rẽ trái|quẹo phải|quẹo trái', '23:お湯': 'nước sôi|nước ấm', '23:音': 'tiếng động', '23:故障': 'hỏng|hư|hư hỏng|bị hỏng|bị hư|trục trặc', '23:道': 'đường phố|đường đi', '23:信号': 'đèn đỏ|đèn xanh đèn đỏ|đèn tín hiệu|tín hiệu giao thông', '23:角': 'góc phố', '23:駐車場': 'bãi đậu xe|chỗ đỗ xe|chỗ đậu xe|bãi giữ xe|bãi gửi xe|bãi xe|nhà để xe', '23:お正月': 'ngày tết', '23:建物': 'công trình', '23:サイズ': 'kích cỡ|kích thước|size',
  '24:くれます': 'cho tôi|tặng tôi|cho mình|tặng mình', '24:直します': 'sửa bài|sửa xe|sửa đồ|sửa lỗi', '24:連れて行きます': 'đưa đi|dắt đi', '24:連れて来ます': 'đưa đến|dắt đến|dẫn tới', '24:送ります': 'tiễn bạn|tiễn khách|đưa về', '24:案内します': 'chỉ đường', '24:おじいさん': 'ông nội|ông ngoại|cụ ông', '24:おばあさん': 'bà nội|bà ngoại|cụ bà', '24:意味': 'nghĩa', '24:お菓子': 'bánh|kẹo|bánh ngọt', '24:全部': 'tất cả|hết', '24:自分で': 'tự|tự bản thân',
  '25:着きます': 'tới nơi|tới', '25:留学します': 'đi du học', '25:年を取ります': 'già|lớn tuổi|thêm tuổi', '25:田舎': 'quê nhà|nông thôn|miền quê|vùng quê|quê hương', '25:チャンス': 'dịp', '25:億': 'một trăm triệu|100 triệu', '25:もし': 'nếu như|giả sử', '25:転勤': 'chuyển chỗ làm|thuyên chuyển', '25:頑張ります': 'cố lên|nỗ lực|ráng', '11:かかります': 'tốn|tốn thời gian|tốn tiền', '1:だれ': 'ai vậy|ai thế', '7:もう': 'rồi' };
const KEM = [['ở|bên|phía|đằng|ở bên|ở phía|ở đằng|phía bên', '10:上 10:下 10:前 10:後ろ 10:右 10:左 10:中 10:外 10:隣 10:近く 10:間'], ['trời', '8:暑い 8:寒い 12:暖かい 12:涼しい 12:雨 12:雪 16:明るい 16:暗い'], ['bị', '17:熱 17:病気 17:風邪 23:故障']];
function cacNghia(w) {
  if (w.ng) return w.ng; const chinh = [], them = [], bo = s => s.replace(/\([^)]*\)/g, ' ');
  for (const nhom of tachNghia(w.m.replace(/（[^）]*）/g, ''), ';—')) {
    const ps = tachNghia(nhom.replace(/ \/ /g, ','), ','), cuoi = (nhom.match(/\(([^)]*)\)\s*$/) || [])[1]; // chú thích ở cuối dùng chung cho cả nhóm: "mang, mặc (giày, quần)"
    for (const p of ps) {
      if (CO_NHAT.test(bo(p)) || !tachTu(bo(p)).length) continue; chinh.push(...moGach(bo(p).trim()));
      const chen = (x, dat) => { for (let y of [x, ...x.split(/[,;\/]/)]) if (!CO_NHAT.test(y)) { if (/của mình/.test(y)) them.push(dat('của tôi'), dat('mình'), dat('tôi')); them.push(dat(y)); } };
      for (const m of p.matchAll(/\(([^)]*)\)/g)) chen(m[1], y => bo(p.slice(0, m.index)) + ' ' + y + ' ' + bo(p.slice(m.index + m[0].length)));
      if (cuoi && !/\)\s*$/.test(p)) chen(cuoi, y => bo(p) + ' ' + y);
    }
  }
  for (const c of chinh) if (/^(buổi|mùa|trường|cây|kỳ) /.test(c)) them.push(c.replace(/^\S+ /, ''));
  const lam = bd => [...new Set([...chinh, ...them.flatMap(moGach)].map(x => tachTu(x, bd).join(' ')).filter(Boolean))];
  const gan = (GAN[w.id] || '').split('|'); for (const [dem, ids] of KEM) if (ids.split(' ').includes(w.id)) for (const c of chinh) { const goc = c.replace(/^(bên|phía) /, ''); gan.push(goc, ...dem.split('|').map(d => d + ' ' + goc)); }
  const doi = bd => gan.map(x => tachTu(x, bd).join(' ')).filter(Boolean);
  return w.ng = { chinh, co: lam(false), khong: lam(true), ganCo: doi(false), ganKhong: doi(true) };
}
const DEM = ' một cái con chiếc quả quyển cuốn tờ tấm đôi bức bộ ngôi món xe là ', DUOI = ' ạ nhé nha nhỉ ', NOI = ' hoặc hay và ', PHU = ' không chưa chẳng chả đừng ', bangTu = {};
function nghiaKhac(bd) { // nghĩa của mọi từ trong sổ, để câu gõ trùng hẳn nghĩa của từ khác thì không được du di
  return bangTu[bd] = bangTu[bd] || { moi: new Set(W.flatMap(w => cacNghia(w)[bd ? 'khong' : 'co'])), ...Object.fromEntries(Object.entries({ DEM, DUOI, NOI, PHU }).map(([k, x]) => [k, new Set(tachTu(x, bd))])) };
}
function checkMeaning(w, val) {
  val = nuaGoc(val); const s = val.toLowerCase().normalize('NFC'), bd = s === norm(s), v = tachTu(val, bd), N = cacNghia(w), ng = N[bd ? 'khong' : 'co'], gan = N[bd ? 'ganKhong' : 'ganCo'], B = nghiaKhac(bd); if (!v.length) return false;
  if (ng.includes(v.join(' ')) || N.ganCo.includes(tachTu(val).join(' '))) return true; if (B.moi.has(v.join(' '))) return false;
  const ps = ng.map(x => x.split(' ')), tat = ps.concat(gan.map(x => x.split(' '))), hop = (p, i) => p.every((t, j) => v[i + j] === t);
  // ghép: mỗi nghĩa dùng một lần, theo thứ tự nào cũng được ("lớn, to"; "cái ô"; "to hoặc lớn")
  const ghep = (i, da, mo) => i === v.length ? !mo && da.length > 0 : (mo && B.DEM.has(v[i]) && ghep(i + 1, da, mo)) || (!mo && B.NOI.has(v[i]) && ghep(i + 1, da, true)) || (!mo && B.DUOI.has(v[i]) && ghep(i + 1, da, mo)) || tat.some((p, k) => !da.includes(k) && hop(p, i) && ghep(i + p.length, [...da, k], false));
  if (ghep(0, [], true)) return true;
  // nghĩa dài thì được thiếu một phần ("hân hạnh" cho "rất hân hạnh"), nhưng không được làm mất chữ "không"
  const dem = a => a.filter(t => B.PHU.has(t)).length, u = v.length > 1 && B.DEM.has(v[0]) ? v.slice(1) : v;
  return ps.some(p => p.length > 2 && u.length < p.length && u.length >= Math.ceil(p.length * 2 / 3) && dem(p) === dem(u) && (' ' + p.join(' ') + ' ').includes(' ' + u.join(' ') + ' '));
}

/* Mặt hỏi: nghĩa không kèm chữ Nhật (chữ Nhật trong ngoặc là đáp án, chỉ hiện sau khi lật), cộng chú thích phân biệt từ dễ lẫn */
const HOI = { '5:新幹線': 'tàu cao tốc của Nhật', '6:お酒': 'rượu; rượu gạo Nhật', '12:すきやき': 'món lẩu thịt bò của Nhật', '18:カラオケ': 'hát theo nhạc có sẵn, lời chạy trên màn hình', '19:相撲': 'môn vật truyền thống của Nhật', '20:着物': 'trang phục truyền thống của Nhật' };
const hoiNghia = w => HOI[w.id] || w.m.split('—').filter((x, i) => !i || !CO_NHAT.test(x)).join('—').replace(/\(([^()]*)\)/g, (m, x) => { if (!CO_NHAT.test(x)) return m; const a = x.split(/[;,]/).filter(y => !CO_NHAT.test(y)); return a.length ? `(${a.join(';').trim()})` : ''; }).replace(/\s+/g, ' ').trim();
const PB_NGHIA = { // hỏi bằng nghĩa → tìm từ
  '1:私': 'cách nói chung, ai cũng dùng được', '1:～さん': 'gắn sau tên người', '1:どなた': 'lịch sự', '2:携帯': 'loại mang theo người', '3:電話': 'điện thoại nói chung', '7:教えます': 'chỉ cho ai biết', '11:～だけ': 'chỉ có bấy nhiêu', '3:どこ': 'cách nói thường', '3:お手洗い': 'lịch sự', '3:家': 'nhà mình đang ở',
  '4:朝': 'lúc đầu ngày, không phải AM', '4:晩': 'từ lúc trời tối, không phải PM', '4:働きます': 'nói chung, không nhấn vào nơi làm', '4:勉強します': 'học bài, học nói chung', '4:終わります': 'động từ', '20:終わり': 'danh từ',
  '5:帰ります': 'về nhà, về nước', '21:～に ついて': 'nói về một chủ đề', '6:します': 'từ dùng chung cho mọi việc; chơi thể thao', '13:遊びます': 'vui chơi, đi chơi', '15:作ります': 'tạo ra đồ vật, món ăn',
  '6:ちょっと': 'hay dùng khi nói chuyện', '9:少し': 'trang trọng hơn, dùng cả khi viết', '7:～語': 'tên ngôn ngữ', '7:送ります': 'gửi đồ, gửi thư tới người ở xa', '7:あげます': 'mình cho người khác', '14:呼びます': 'gọi người, gọi taxi',
  '8:易しい': 'trái nghĩa với khó', '9:たくさん': 'đi với động từ', '12:多い': 'tính từ', '15:住みます': 'sinh sống lâu dài', '15:いらっしゃいます': 'kính ngữ', '10:ビル': 'nhà cao tầng, từ mượn tiếng Anh', '23:建物': 'công trình xây dựng nói chung',
  '10:前': 'vị trí', '10:後ろ': 'vị trí', '14:あとで': 'thời gian', '10:近く': 'danh từ, chỉ nơi chốn', '12:近い': 'tính từ', '11:～ぐらい': 'đi với số lượng, khoảng thời gian', '12:どちら': 'lịch sự', '14:砂糖': 'gia vị ngọt', '23:道': 'đường đi',
  '16:～て から': 'xong việc này mới tới việc kia', '20:～くん': 'gắn sau tên người', '20:～けど': 'thân mật', '25:もし': 'đứng đầu câu', '25:～たら': 'gắn vào động từ, tính từ' };
const PB_CHU = { // hỏi bằng chữ hoặc tiếng → tìm cách đọc, tìm nghĩa
  '14:降ります': 'nói về mưa, tuyết', '16:降ります': 'nói về tàu, xe', '1:～人': 'chỉ quốc tịch', '11:～人': 'đếm số người', '7:送ります': 'nói về đồ vật', '24:送ります': 'nói về người', '3:どちら': 'hỏi hướng, nơi chốn', '12:どちら': 'so sánh hai thứ', '7:かけます': 'đi với điện thoại', '22:かけます': 'đi với kính', '24:いれます': 'đi với cà phê, trà' };
const pbHTML = x => x ? `<div class="pb">${esc(x)}</div>` : '';
const hoiDe = w => `“${esc(hoiNghia(w))}”${PB_NGHIA[w.id] ? ` <span class="note">(${esc(PB_NGHIA[w.id])})</span>` : ''}`;

const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
const PLAN_CFG = { 15: { voc: 25, newc: 5, gram: 8, talk: 4 }, 30: { voc: 50, newc: 10, gram: 15, talk: 8 }, 45: { voc: 80, newc: 15, gram: 25, talk: 12 } };
const fresh = () => ({ v: 1, cards: {}, days: {}, newDay: 0, newCount: 0, settings: { maxL: MAXL, perDay: 10, perSet: false, mode: 'mix', rate: 1, furi: true, r2: 1 }, updated: 0 });
let S = fresh();
function adopt(x) {
  if (!x || x.v !== 1) return; const f = fresh(), cu = x.settings || {}; S = Object.assign(f, x, { settings: Object.assign(f.settings, cu) });
  for (const k of ['voice', 'vf', 'vm']) delete S.settings[k]; // bản cũ cho chọn giọng của máy: bỏ, về giọng thu sẵn
  if (cu.perSet === undefined) delete S.settings.perSet; // dữ liệu bản cũ: xem moiNgay
}
let saveErr = '', locked = false, lastRaw = null;
function warnUI() { const w = $('#warn'); w.classList.toggle('hide', !saveErr); w.textContent = saveErr; }
{ let raw = null;
  try { raw = localStorage.getItem(KEY); const o = JSON.parse(raw); if (raw !== null && !(o && o.v === 1)) throw 0; adopt(o); lastRaw = raw; }
  catch (e) { S = fresh(); if (raw !== null) { // dữ liệu hỏng: cất nguyên bản trước khi ghi bất cứ thứ gì; không cất được thì không ghi đè
    try { localStorage.setItem(KEY + '.hong', raw); } catch (er) { locked = true; }
    saveErr = 'Tiến độ lưu trên máy này bị hỏng. ' + (locked ? 'App tạm khóa lưu để không ghi đè dữ liệu cũ. ' : 'Bản hỏng vẫn được giữ lại. ') + 'Vào Tiến độ, mục Dữ liệu để khôi phục từ file sao lưu.'; } } }
if (!S.settings.r2) { if (+S.settings.rate === 0.9) S.settings.rate = 1; S.settings.r2 = 1; }

const setSync = t => { $('#sync').textContent = t; };
function saveLocal() {
  try { if (locked) throw 0;
    // cửa sổ khác đã lưu mà cửa sổ này chưa biết (vd vừa bị trình duyệt cho ngủ): gộp trước, không ghi đè
    const now = localStorage.getItem(KEY); if (now !== null && lastRaw !== null && now !== lastRaw) try { const o = JSON.parse(now); if (o && o.v === 1) adopt(mergeState(S, o)); } catch (er) {}
    const raw = JSON.stringify(S); localStorage.setItem(KEY, raw); lastRaw = raw; if (/^Chưa lưu/.test(saveErr)) { saveErr = ''; warnUI(); } return true; }
  catch (e) { if (!locked) saveErr = 'Chưa lưu được vào máy: bộ nhớ trình duyệt đầy hoặc bị chặn. ' + 'Đóng app lúc này sẽ mất tiến độ vừa học. Vào Tiến độ, bấm Sao lưu để giữ lại.'; warnUI(); setSync('Chưa lưu được'); return false; }
}
// mở ở hai tab: tab kia vừa lưu thì hợp nhất, không ghi đè bài của nhau
window.addEventListener('storage', e => { if (e.key === KEY && e.newValue) try { absorb(JSON.parse(e.newValue)); } catch (er) {} });
function save() { S.updated = Date.now(); return saveLocal(); }
// Hợp nhất tiến độ giữa các máy: không máy nào ghi đè mất bài của máy kia
const dayOfMs = ms => Math.floor((ms - new Date(ms).getTimezoneOffset() * 60000) / 86400000);
// Bản x bị thay thế từ mốc R (xóa tiến độ / khôi phục): chỉ giữ phần phát sinh sau R
function pruneBefore(x, R) {
  if ((x.updated || 0) < R) return null;
  const y = JSON.parse(JSON.stringify(x)), d0 = dayOfMs(R), keepNew = m => { const r = {}; for (const k in (m || {})) if ((m[k].u || 0) >= R) r[k] = m[k]; return r; };
  y.cards = keepNew(y.cards); y.gcards = keepNew(y.gcards);
  const days = {}; for (const k in (y.days || {})) if (+k >= d0) days[k] = y.days[k]; y.days = days;
  const deep = {}; for (const k in (y.deep || {})) { const a = y.deep[k].filter(t => t >= d0); if (a.length) deep[k] = a; } y.deep = deep;
  const gd = {}; for (const k in (y.gdone || {})) if (((y.gdT || {})[k] || 0) >= R) gd[k] = y.gdone[k]; y.gdone = gd;
  ['tests', 'gquiz', 'reads', 'tk1', 'tk2'].forEach(k => { y[k] = {}; }); if (y.plan && y.plan.day < d0) delete y.plan; if (y.vao && !(y.vao.t >= R)) delete y.vao;
  for (const k in (y.stT || {})) if (y.stT[k] < R) delete y.stT[k];
  if (y.plan && y.plan.minT < R) delete y.plan.minT;
  return y;
}
/* Hoàn tác phải thắng khi gộp với cửa sổ (máy) còn giữ bản đã chấm:
   plan.huy['cards:mã'] = [mốc bản được trả về, lúc hoàn tác]: bản chấm có mốc nằm giữa hai số này là bản đã bỏ;
   plan.tru = [số lượt, số từ mới, số thẻ ngữ pháp mới] trong ngày đã bớt vì hoàn tác, để phép lấy số lớn hơn không cộng lại phần đã bớt.
   Nằm trong kế hoạch của ngày nên sang ngày mới tự hết, không dồn lại. */
const daHuy = (huy, k, u) => { const h = (huy || {})[k]; return !!h && u > h[0] && u <= h[1]; };
function mergeState(a, b) {
  if (!b || b.v !== 1) return a; if (!a || a.v !== 1) return b;
  { const ra = a.baseAt || 0, rb = b.baseAt || 0;
    if (ra !== rb) { const R = Math.max(ra, rb); if (ra > rb) { b = pruneBefore(b, R); if (!b) return a; } else { a = pruneBefore(a, R); if (!a) return b; } } }
  const newer = (a.updated || 0) >= (b.updated || 0) ? a : b, older = newer === a ? b : a;
  const out = JSON.parse(JSON.stringify(newer));
  const huy = {}; for (const x of [a, b]) for (const [k, h] of Object.entries((x.plan || {}).huy || {})) if (!(huy[k] && huy[k][1] >= h[1])) huy[k] = h;
  const bot = (x, d, i) => x.plan && x.plan.tru && x.plan.day === +d ? x.plan.tru[i] : 0, botNhat = (d, i) => Math.max(bot(a, d, i), bot(b, d, i)); // số đã bớt mà từng bản biết
  const mCards = (x, y, kho) => { const r = {}, con = (m, k) => !daHuy(huy, kho + ':' + k, m[k].u || 0); for (const k in (x || {})) if (con(x, k)) r[k] = x[k]; for (const k in (y || {})) { if (!con(y, k)) continue; const p = r[k], q = y[k]; if (!p) { r[k] = q; continue; } const pu = p.u || 0, qu = q.u || 0; if (qu > pu || (qu === pu && (q.n || 0) > (p.n || 0))) r[k] = q; } return r; };
  const mMax = (x, y) => { const r = Object.assign({}, x || {}); for (const k in (y || {})) r[k] = Math.max(+r[k] || 0, +y[k] || 0); return r; };
  out.cards = mCards(newer.cards, older.cards, 'cards');
  out.gcards = mCards(newer.gcards, older.gcards, 'gcards');
  out.days = mMax(newer.days, older.days);
  for (const d in out.days) if (botNhat(d, 0)) { const n = Math.max(...[a, b].map(x => ((x.days || {})[d] || 0) + bot(x, d, 0))) - botNhat(d, 0); if (n > 0) out.days[d] = n; else delete out.days[d]; }
  out.gquiz = mMax(newer.gquiz, older.gquiz);
  out.reads = mMax(newer.reads, older.reads);
  out.tests = Object.assign({}, newer.tests || {}); for (const k in (older.tests || {})) { const p = out.tests[k], q = older.tests[k]; out.tests[k] = p ? { best: Math.max(p.best || 0, q.best || 0), last: p.last } : q; }
  out.gdT = mMax(newer.gdT, older.gdT); out.gdone = Object.assign({}, newer.gdone || {});
  for (const k in (older.gdone || {})) if (!(k in out.gdone) || ((older.gdT || {})[k] || 0) > ((newer.gdT || {})[k] || 0)) out.gdone[k] = older.gdone[k];
  out.deep = Object.assign({}, newer.deep || {}); for (const k in (older.deep || {})) out.deep[k] = [...new Set([...(out.deep[k] || []), ...older.deep[k]])].sort((x, y) => x - y);
  const cnt = (dk, ck, i) => { const d = a[dk] || 0; if (d === (b[dk] || 0)) out[ck] = Math.max(...[a, b].map(x => (x[ck] || 0) + bot(x, d, i))) - botNhat(d, i); else { const w = (a[dk] || 0) > (b[dk] || 0) ? a : b; out[dk] = w[dk]; out[ck] = w[ck] || 0; } };
  cnt('newDay', 'newCount', 1); cnt('gNewDay', 'gNewCount', 2);
  out.tk1 = mMax(newer.tk1, older.tk1); out.tk2 = mMax(newer.tk2, older.tk2);
  { const p = a.plan, q = b.plan; if (p || q) { const w = !p ? q : !q ? p : (p.day || 0) >= (q.day || 0) ? p : q; out.plan = JSON.parse(JSON.stringify(w)); if (p && q && p.day === q.day) out.plan.done = Object.assign({}, q.done, p.done); for (const k in (out.plan.done || {})) if (daHuy(huy, 'plan:' + k, out.plan.done[k])) delete out.plan.done[k];
    const d = out.plan.day; if (p && q && p.day === q.day && Object.keys(huy).length) out.plan.huy = huy; if (botNhat(d, 0) || botNhat(d, 1) || botNhat(d, 2)) out.plan.tru = [0, 1, 2].map(i => botNhat(d, i)); } }
  // cài đặt và mức 15/30/45′: từng món lấy lần đổi sau cùng; không có mốc (dữ liệu cũ) coi là 0, bằng mốc thì theo bản mới hơn
  for (const k of new Set([a, b].flatMap(x => Object.keys(x.stT || {})))) {
    const ta = (a.stT || {})[k] || 0, tb = (b.stT || {})[k] || 0, x = ta > tb ? a : tb > ta ? b : newer;
    out.stT = out.stT || {}; out.stT[k] = Math.max(ta, tb); out.settings = out.settings || {};
    for (const f of k === 'perDay' ? ['perDay', 'perSet'] : [k]) { const v = (x.settings || {})[f]; if (v === undefined) delete out.settings[f]; else out.settings[f] = v; }
  }
  { const m = [a.plan, b.plan].filter(x => x && x.minT).sort((x, y) => y.minT - x.minT)[0]; if (m && out.plan) { out.plan.min = m.min; out.plan.minT = m.minT; } }
  { const v = [a.vao, b.vao].filter(Boolean).sort((x, y) => y.t - x.t)[0]; if (v) out.vao = v; } // bài kiểm tra đầu vào: lần làm sau cùng thắng
  out.updated = Math.max(a.updated || 0, b.updated || 0);
  out.baseAt = Math.max(a.baseAt || 0, b.baseAt || 0) || undefined;
  return out;
}
const sameState = (x, y) => JSON.stringify(x) === JSON.stringify(y);
function inSession() { return ['sess', 'gsrs', 'talk', 'vao'].some(id => { const e = document.getElementById(id); return e && !e.classList.contains('hide'); }); }
function absorb(remote) {
  if (/bị hỏng/.test(saveErr) && remote && remote.v === 1) { locked = false; saveErr = ''; warnUI(); } // đã có bản đồng bộ để thay
  const m = mergeState(S, remote); if (sameState(m, S)) return false;
  adopt(m); saveLocal(); applySettings(); if (!inSession()) renderAll(); return true; // đang học thì chỉ đổi ô cài đặt và furigana, không ngắt phiên
}
/* ===== Âm thanh: một bộ phát chung cho mọi nút Nghe, hội thoại và chế độ nghe liền =====
   Chống mất tiếng trên điện thoại: mở khóa âm thanh ở lần chạm đầu, đặt phiên phát "playback" (iPhone iOS 17+,
   giúp phát cả khi gạt chế độ Im lặng), chia câu dài, đồng hồ dự phòng khi máy không báo "đã đọc xong",
   giữ màn hình sáng khi nghe liền. */
const SILENT_WAV = 'data:audio/wav;base64,UklGRoQJAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YWAJAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIA=';
const AU = { gen: 0, speaking: false, unlocked: false, keepEl: null, wl: null, log: [], started: 0, ended: 0, lastErr: '' };
const hasTTS = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
function auLog(m) { AU.log.push(new Date().toLocaleTimeString('vi-VN') + ' · ' + m); if (AU.log.length > 10) AU.log.shift(); const d = document.getElementById('auLog'); if (d) d.textContent = AU.log.join('\n'); }
function auSession() { try { if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch (e) {} }
function auUnlock() {
  auSession();
  if (AU.unlocked) return; AU.unlocked = true;
  try { const a = player(); a.src = SILENT_WAV; const p = a.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
  try { if (hasTTS) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; u.lang = 'ja-JP'; speechSynthesis.speak(u); } } catch (e) {}
}
['touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, auUnlock, { capture: true, passive: true }));
function auKeep(on) {
  try {
    if (on) { if (!AU.keepEl) { AU.keepEl = new Audio(SILENT_WAV); AU.keepEl.loop = true; AU.keepEl.setAttribute('playsinline', ''); } const p = AU.keepEl.play(); if (p && p.catch) p.catch(() => {}); }
    else if (AU.keepEl) AU.keepEl.pause();
  } catch (e) {}
}
async function wakeOn() { try { if ('wakeLock' in navigator && !AU.wl) { AU.wl = await navigator.wakeLock.request('screen'); AU.wl.addEventListener('release', () => { AU.wl = null; }); } } catch (e) { auLog('Không giữ được màn hình sáng (' + (e.name || 'lỗi') + '). Hãy để màn hình luôn bật khi nghe.'); } }
function wakeOff() { try { if (AU.wl) AU.wl.release(); } catch (e) {} AU.wl = null; }
// Chia đoạn dài thành từng câu ngắn: tránh lỗi trình duyệt tự cắt câu dài (Chrome ~15 giây) và để dừng nhanh
function auChunks(t) {
  const s = String(t).replace(/\s+/g, ' ').trim(); if (!s) return [];
  return (s.match(/[^。！？!?\n]+[。！？!?\n」]*/g) || [s]).flatMap(x => x.length > 60 ? (x.match(/[^、]+、?/g) || [x]) : [x]).map(x => x.trim()).filter(x => /[぀-ヿ一-鿿A-Za-z0-9]/.test(x));
}
function auUtter(text, o = {}) {
  return new Promise(res => {
    let done = false, wd = null;
    const fin = r => { if (done) return; done = true; clearTimeout(wd); AU.speaking = false; res(r); };
    try {
      const u = new SpeechSynthesisUtterance(text); u.lang = 'ja-JP'; const vv = voiceFor(o.g || 'f'); if (vv.voice) u.voice = vv.voice;
      u.rate = o.rate || +S.settings.rate || 1; u.pitch = Math.max(0.5, Math.min(2, (o.pitch || 1) * vv.pitch)); u.volume = 1;
      u.onstart = () => { AU.started++; };
      u.onend = () => { AU.ended++; fin('end'); };
      u.onerror = e => { const er = (e && e.error) || 'lỗi'; if (er !== 'interrupted' && er !== 'canceled') { AU.lastErr = er; auLog('Lỗi phát: ' + er); } fin('error'); };
      const est = 3000 + text.replace(/[\s、。！？「」]/g, '').length * 260 / u.rate;
      wd = setTimeout(() => fin('timeout'), est);
      AU.speaking = true; speechSynthesis.speak(u);
      if (speechSynthesis.paused) speechSynthesis.resume();
    } catch (e) { AU.lastErr = String(e); fin('error'); }
  });
}
const auWait = ms => new Promise(r => setTimeout(r, ms));
/* Giọng thu sẵn (ElevenLabs, VOICEVOX): mỗi bài một file MP3 ghép từ các câu; cắt đúng đoạn byte của câu rồi phát bằng thẻ audio.
   Thẻ audio phát được cả khi iPhone ở chế độ Im lặng và khi khóa màn hình; không có câu thu sẵn thì dùng giọng của máy. */
const clipRole = o => (o && o.g === 'm' ? 'm' : 'f') + (o && o.pitch && o.pitch !== 1 ? '2' : '');
const clipKey = (t, o) => clipRole(o) + '|' + readOf(String(t)).replace(/[\s　]/g, '');
const findClip = (t, o) => CLIPS[clipKey(t, o)] || (o && o.pitch && o.pitch !== 1 ? CLIPS[clipKey(t, { g: o.g })] : null) || null;
const BUND = {};
function bundle(id) { if (!BUND[id]) BUND[id] = AmThanh.lay(id).catch(e => { delete BUND[id]; auLog('Không tải được audio/' + id + '.mp3: ' + e.message); throw e; }); return BUND[id]; }
function player() { if (!AU.pl) { AU.pl = new Audio(); AU.pl.setAttribute('playsinline', ''); AU.pl.preload = 'auto'; } return AU.pl; }
async function clipBlob(c) { const buf = await bundle(c[0]); return new Blob([buf.slice(c[1], c[1] + c[2])], { type: 'audio/mpeg' }); }
function playUrl(url, durMs, rate) {
  return new Promise(res => {
    const a = player(); let done = false, wd = null;
    const fin = r => { if (done) return; done = true; clearTimeout(wd); a.onended = a.onerror = null; res(r); };
    a.onended = () => { AU.ended++; fin('end'); }; a.onerror = () => { AU.lastErr = 'audio'; fin('error'); };
    a.src = url; a.playbackRate = rate; try { a.preservesPitch = true; a.webkitPreservesPitch = true; } catch (e) {}
    const p = a.play(); AU.started++; if (p && p.catch) p.catch(e => { AU.lastErr = e.name || 'play'; auLog('Không phát được: ' + (e.name || '') + '. Chạm vào màn hình rồi thử lại.'); fin('error'); });
    wd = setTimeout(() => fin('timeout'), durMs / rate + 4000);
    AU.stopCur = () => { try { a.pause(); } catch (e) {} fin('stop'); };
  });
}
async function auSay(text, o = {}) {
  const g = AU.gen, c = findClip(text, o);
  if (c) {
    try { const b = await clipBlob(c); if (g !== AU.gen) return false; const url = URL.createObjectURL(b); await playUrl(url, c[3], o.rate || +S.settings.rate || 1); URL.revokeObjectURL(url); return g === AU.gen; }
    catch (e) { if (g !== AU.gen) return false; }
  }
  if (!hasTTS) return false;
  for (const ch of auChunks(readOf(text))) { if (g !== AU.gen) return false; await auUtter(ch, o); }
  return g === AU.gen;
}
function auStop() { AU.gen++; if (AU.stopCur) { const f = AU.stopCur; AU.stopCur = null; f(); } try { if (hasTTS && (speechSynthesis.speaking || speechSynthesis.pending || AU.speaking)) speechSynthesis.cancel(); } catch (e) {} AU.speaking = false; }
// Nút Nghe đơn lẻ: dừng mọi thứ đang phát rồi đọc câu mới
function speak(t, o) {
  if (!hasTTS && !findClip(t, o)) return;
  auUnlock();
  const busy = hasTTS && (AU.speaking || speechSynthesis.speaking || speechSynthesis.pending);
  stopKaiwa(); podStop(); auStop(); const g = AU.gen;
  if (busy) setTimeout(() => { if (g === AU.gen) auSay(t, o || {}); }, 120); else auSay(t, o || {});
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  try { if (hasTTS && speechSynthesis.paused) speechSynthesis.resume(); } catch (e) {}
  auSession(); if (P && P.playing) wakeOn();
  newDay();
});

let jaVoice = null, voiceCount = 0, jaList = [];
const MALE_RE = /otoya|hattori|ichiro|keita|daichi|naoki|shiori?_?m|male|男/i, FEMALE_RE = /kyoko|o-?ren|nanami|haruka|ayumi|sayaka|mizuki|aoi|mayu|shiori|female|google|女/i;
const vGender = v => MALE_RE.test(v.name) ? 'm' : FEMALE_RE.test(v.name) ? 'f' : '?';
function pickVoice() {
  try { const vs = speechSynthesis.getVoices() || []; voiceCount = vs.length; jaList = vs.filter(v => /^ja(-|_|$)/i.test(v.lang)); jaVoice = jaList.find(v => vGender(v) === 'f') || jaList[0] || null; } catch (e) { jaVoice = null; jaList = []; }
}
// Giọng máy dự phòng, nữ / nam: tự đoán theo tên giọng.
// Máy chỉ có một giọng tiếng Nhật: dùng cùng giọng nhưng đổi cao độ (nữ cao, nam trầm).
function voiceFor(g) {
  const f = jaList.find(v => vGender(v) === 'f') || jaList[0] || null;
  const m = jaList.find(v => vGender(v) === 'm') || null;
  const two = m && f && m.name !== f.name;
  if (g === 'm') return two ? { voice: m, pitch: 1 } : { voice: m || f, pitch: 0.75 };
  return { voice: f, pitch: two ? 1 : 1.12 };
}
const canListen = () => hasTTS || typeof CLIPS !== 'undefined';
if (hasTTS) { pickVoice(); try { speechSynthesis.addEventListener('voiceschanged', pickVoice); } catch (e) { speechSynthesis.onvoiceschanged = pickVoice; } let tries = 0; const iv = setInterval(() => { pickVoice(); if (jaVoice || ++tries > 12) clearInterval(iv); }, 500); }

const inScope = () => W.filter(w => w.l <= S.settings.maxL && !w.dup);
const dueList = () => { const t = today(); return inScope().filter(w => { const c = S.cards[w.id]; return c && c.b > 0 && c.due <= t; }); };
const newList = () => inScope().filter(w => !S.cards[w.id]);
// Số từ mới mỗi ngày: người dùng đã đặt thì theo đúng số đó; chưa đặt thì theo mức kế hoạch 15/30/45′.
// Dữ liệu bản cũ (chưa có perSet): bản đó lấy số nhỏ hơn trong hai số, nên giữ đúng số ấy; đổi 15/30/45′ thì chốt lại trước (chotMoi)
const daDat = () => S.settings.perSet ?? true;
const moiNgay = () => S.settings.perSet === undefined ? Math.min(S.settings.perDay, planCfg().newc) : S.settings.perSet ? S.settings.perDay : planCfg().newc;
const chotMoi = () => { if (S.settings.perSet === undefined) { S.settings.perDay = moiNgay(); S.settings.perSet = true; } };
function chiaTu(cap) { // số thẻ đến hạn và số từ mới của phần Ôn từ vựng
  const d = dueList().length, n = Math.min(newLeft(), newList().length); return { d, dd: Math.min(d, cap), n: daDat() ? n : Math.min(n, Math.max(0, cap - d)) };
}
function hocHet() { // ngày học tới từ mới cuối cùng trong phạm vi đang chọn
  const con = newList().length, moi = moiNgay(); if (!con || !moi) return ''; const nay = Math.min(newLeft(), con), d = new Date((today() + Math.ceil((con - nay) / moi)) * 864e5).toISOString().slice(0, 10).split('-').reverse().join('/');
  return `Với mức này, dự kiến học hết từ mới ngày ${d}${S.settings.maxL < MAXL ? ` (tới bài ${S.settings.maxL})` : ''}.`;
}
function newLeft() { if (S.newDay !== today()) { S.newDay = today(); S.newCount = 0; } return Math.max(0, moiNgay() - S.newCount); }
function streak() { let d = today(); if (!S.days[d]) d--; let n = 0; while (S.days[d]) { n++; d--; } return n; }
const boxOf = id => (S.cards[id] ? S.cards[id].b : 0);
/* Đã thuộc = lần ôn cách lần trước từ 7 ngày trở lên mà vẫn nhớ (m7 = 1); quên thì tính lại từ đầu.
   Thẻ cũ chưa có m7 thì suy ra: thẻ hộp cũ từ hộp 7 ngày trở lên; thẻ FSRS nhớ đều thì lần ôn thứ ba mới cách trên 7 ngày */
const thuoc = c => !!c && c.b > 0 && !!(c.m7 ?? (c.b >= 3 && (!c.s || c.n >= 3))), daThuoc = w => thuoc(S.cards[w.id]);
const ngayCach = (c, t) => { const x = c && c.b ? fMigrate(Object.assign({}, c)) : null; return x && x.lr != null ? t - x.lr : 0; };
/* ===== FSRS-4.5: lịch ôn theo mô hình trí nhớ (thay cho hộp Leitner) =====
   s = độ ổn định (số ngày tới khi còn nhớ 90%), d = độ khó 1–10, lr = ngày ôn gần nhất.
   b vẫn được giữ làm "cấp độ" suy ra từ s để các phần thống kê cũ dùng tiếp. */
const FW = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
const F_DECAY = -0.5, F_FACTOR = 19 / 81, F_RET = 0.9, F_MAX = 365;
const fClampD = d => Math.min(10, Math.max(1, d));
const fR = (t, s) => Math.pow(1 + F_FACTOR * t / s, F_DECAY);
const fIvl = s => Math.min(F_MAX, Math.max(1, Math.round(s / F_FACTOR * (Math.pow(F_RET, 1 / F_DECAY) - 1))));
const fD0 = g => fClampD(FW[4] - (g - 3) * FW[5]);
const fLvl = s => s < 2 ? 1 : s < 7 ? 2 : s < 14 ? 3 : s < 30 ? 4 : 5;
function fMigrate(c) { if (c.s || !c.b) return c; const iv = INT[c.b] || 1; c.s = iv; c.d = fClampD(fD0(3) + 0.8 * (c.lapses || 0)); c.lr = (c.due || today()) - iv; return c; }
function fsrsNext(c0, g, t) {
  const c = fMigrate(Object.assign({ b: 0, due: t, lapses: 0, n: 0 }, c0 || {}));
  if (!c.s) { c.s = FW[g - 1]; c.d = fD0(g); }
  else {
    const R = fR(Math.max(0, t - (c.lr == null ? t : c.lr)), c.s), d = c.d;
    if (g === 1) c.s = Math.max(0.1, Math.min(c.s, FW[11] * Math.pow(d, -FW[12]) * (Math.pow(c.s + 1, FW[13]) - 1) * Math.exp(FW[14] * (1 - R))));
    else c.s = c.s * (1 + Math.exp(FW[8]) * (11 - d) * Math.pow(c.s, -FW[9]) * (Math.exp(FW[10] * (1 - R)) - 1) * (g === 2 ? FW[15] : 1) * (g === 4 ? FW[16] : 1));
    c.d = fClampD(FW[7] * fD0(3) + (1 - FW[7]) * (d - FW[6] * (g - 3)));
  }
  c.lr = t; c.due = t + fIvl(c.s); c.b = fLvl(c.s);
  return c;
}
const fPreview = (c, g) => fIvl(fsrsNext(c, g, today()).s);
const memLabel = c => c && c.b ? `Nhớ ~${days(fIvl(fMigrate(Object.assign({}, c)).s))}` : 'Mới';
const days = n => n === 1 ? '1 ngày' : n + ' ngày';

function applySettings() {
  $('#sMax').value = S.settings.maxL; $('#sPer').value = daDat() ? moiNgay() : ''; $('#sMode').value = S.settings.mode;
  document.body.classList.toggle('nofuri', !S.settings.furi);
  $('#furiBtn').innerHTML = '<span class="jp fk" aria-hidden="true">ふ</span><span class="fl">Furigana: </span>' + (S.settings.furi ? 'bật' : 'tắt'); $('#furiBtn').setAttribute('aria-pressed', S.settings.furi); $('#furi2').setAttribute('aria-pressed', S.settings.furi);
  const r = $('#nRate'); if (r) r.value = S.settings.rate;
}
// ghi mốc đổi của từng cài đặt: hai cửa sổ (máy) gộp lại thì lần đổi sau cùng thắng
const doiCai = k => { S.stT = Object.assign({}, S.stT, { [k]: Date.now() }); };
$('#sMax').innerHTML = Array.from({ length: MAXL }, (_, i) => `<option value="${i + 1}">Bài ${i + 1}</option>`).join('');
[['#sMax', 'maxL', Number], ['#sMode', 'mode', String]].forEach(([sel, key, f]) => {
  $(sel).addEventListener('change', e => { S.settings[key] = f(e.target.value); doiCai(key); save(); renderHome(); });
});
$('#sPer').addEventListener('change', e => { S.settings.perSet = !!e.target.value; if (e.target.value) S.settings.perDay = +e.target.value; doiCai('perDay'); save(); renderHome(); });
$('#furi2').addEventListener('click', () => $('#furiBtn').click());
$('#furiBtn').addEventListener('click', () => { S.settings.furi = !S.settings.furi; doiCai('furi'); save(); applySettings(); });

function renderHome() {
  renderPlan(); renderBkRow(); vaoRow();
  const d = dueList().length, n = Math.min(newLeft(), newList().length);
  $('#hStreak2').textContent = streak();
  $('#hocHet').textContent = hocHet();
  document.querySelectorAll('#viec [data-viec]').forEach(b => b.setAttribute('aria-pressed', b.dataset.viec === pMode)); $('#sPLwrap').classList.toggle('hide', pMode !== 'lesson');
  const srs = pMode === 'srs', so = srs ? d + n : pracList().length;
  $('#startBtn').disabled = !so; $('#startBtn').textContent = so ? `Bắt đầu ${so} thẻ` : 'Bắt đầu';
  $('#startNote').textContent = !srs ? (so ? 'Không làm đổi lịch ôn' : 'Chưa có từ nào bị quên. Tốt lắm!') : so ? [d ? d + ' thẻ đến hạn' : '', n ? n + ' từ mới' : ''].filter(Boolean).join(' + ') : newList().length ? 'Hôm nay đã học đủ. Muốn học thêm, chọn “Luyện theo bài”.' : 'Đã học hết từ trong phạm vi này. Tăng “Học tới bài” ở Cài đặt kế hoạch.';
}
let pMode = 'srs', pL = 1;
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function pracList() { return pMode === 'lesson' ? W.filter(w => w.l === pL) : W.filter(w => S.cards[w.id] && S.cards[w.id].lapses > 0).sort((a, b) => S.cards[b.id].lapses - S.cards[a.id].lapses).slice(0, 30); }
$('#sPL').innerHTML = Array.from({ length: MAXL }, (_, i) => `<option value="${i + 1}">Bài ${i + 1}</option>`).join('');
$('#viec').addEventListener('click', e => { const b = e.target.closest('[data-viec]'); if (b) { pMode = b.dataset.viec; renderHome(); } });
$('#sPL').addEventListener('change', e => { pL = +e.target.value; renderHome(); });

let Q = [], cur = null, luu = null, flipped = false, sess = { total: 0, done: 0, ok: 0 };
const HOMO = {}; W.forEach(w => { HOMO[w.r] = HOMO[w.r] || new Set(); HOMO[w.r].add(w.m); });
const isHomo = w => HOMO[w.r] && HOMO[w.r].size > 1;
function pickDir(w) {
  let m = S.settings.mode;
  if (m === 'mix') { const o = ['m2w']; o.push(...(w.k ? ['k2r', 'k2r'] : ['r2m'])); if (canListen()) o.push('listen', 'sent'); m = o[Math.floor(Math.random() * o.length)]; }
  if ((m === 'listen' || m === 'sent') && !canListen()) m = w.k ? 'k2r' : 'r2m';
  if (m === 'sent' && !w.ex) m = w.k ? 'k2r' : 'r2m';
  // Từ đồng âm (おきます: dậy / đặt): nghe riêng từ thì không đoán được nghĩa → đổi sang nghe cả câu
  if (m === 'listen' && isHomo(w)) m = w.ex ? 'sent' : 'm2w';
  // Từ chỉ có kana: hỏi "đọc là gì" thì thẻ đã hiện sẵn đáp án → hỏi nghĩa
  if (m === 'k2r' && !w.k) m = 'r2m';
  return m;
}
const lenDau = () => scrollTo({ top: 0, behavior: 'instant' }); // vào phiên học thì phải thấy ngay đầu phiên
function startSess(opt) {
  opt = opt || {}; luu = null;
  if (pMode !== 'srs' && !opt.plan) {
    Q = shuffle(pracList().map(w => ({ w, prac: true })));
    sess = { total: Q.length, tu: Q.length, done: 0, ok: 0, prac: true };
    $('#home').classList.add('hide'); $('#done').classList.add('hide'); $('#sess').classList.remove('hide');
    next(); lenDau(); return;
  }
  let d = dueList().sort((a, b) => S.cards[a.id].due - S.cards[b.id].due).map(w => ({ w }));
  let n = newList().slice(0, newLeft()).map(w => ({ w, isNew: true }));
  if (opt.cap) { const c = chiaTu(opt.cap); d = d.slice(0, c.dd); n = n.slice(0, c.n); }
  Q = []; const a = d.slice(), b = n.slice();
  while (a.length || b.length) { if (a.length) Q.push(a.shift()); if (a.length) Q.push(a.shift()); if (b.length) Q.push(b.shift()); }
  sess = { total: Q.length, tu: Q.length, done: 0, ok: 0, plan: !!opt.plan, day: today() };
  $('#home').classList.add('hide'); $('#done').classList.add('hide'); $('#sess').classList.remove('hide');
  next(); lenDau();
}

/* Hán Việt từng chữ: lấy từ chính dữ liệu từ vựng (đã căn từng chữ), cộng các chữ chỉ xuất hiện trong câu ví dụ */
const HV_EXTRA = {東:'ĐÔNG',京:'KINH',靴:'NGOA',阪:'PHẢN',都:'ĐÔ',紙:'CHỈ',町:'ĐINH',寺:'TỰ',苦:'KHỔ',納:'NẠP',豆:'ĐẬU',机:'KỶ',郵:'BƯU',局:'CỤC',様:'DẠNG',桜:'ANH',北:'BẮC',山:'SƠN',紅:'HỒNG',富:'PHÚ',士:'SĨ',牛:'NGƯU',丼:'TỈNH',械:'GIỚI',経:'KINH',済:'TẾ',座:'TỌA',工:'CÔNG',走:'TẨU',磨:'MA',痛:'THỐNG',五:'NGŨ',宿:'TÚC',題:'ĐỀ',財:'TÀI',馬:'MÃ',旅:'LỮ',化:'HÓA',白:'BẠCH',探:'THÁM',図:'ĐỒ',赤:'XÍCH',決:'QUYẾT'};
const HV_DEFAULT = {行:'HÀNH',楽:'LẠC',使:'SỬ',長:'TRƯỜNG',相:'TƯƠNG'};
const KRUN = /[一-鿿々]+/g;
const RUNS = {}, CNT = {}, KDEF = {};
W.forEach(w => {
  if (!w.k || !w.hv) return;
  const toks = w.hv.split(/[\s·]+/).filter(Boolean), chars = [...w.k].filter(c => /[一-鿿々]/.test(c));
  if (chars.length !== toks.length) return;
  let i = 0; w.kb = [];
  (w.k.match(KRUN) || []).forEach(run => {
    const t = [];
    for (let n = [...run].length; n--;) t.push(toks[i++]);
    for (let x = 0; x < run.length; x++) for (let y = x + 1; y <= run.length; y++) { const sub = run.slice(x, y); if (!RUNS[sub] && (y - x > 1 || run.length === 1)) RUNS[sub] = t.slice(x, y); }
    [...run].forEach((c, j) => { if (c !== '々') { CNT[c] = CNT[c] || {}; CNT[c][t[j]] = (CNT[c][t[j]] || 0) + 1; } w.kb.push([c, t[j]]); });
  });
});
for (const c in CNT) KDEF[c] = Object.entries(CNT[c]).sort((a, b) => b[1] - a[1])[0][0];
Object.assign(KDEF, HV_EXTRA, HV_DEFAULT);
function hvRun(run) {
  if (RUNS[run]) return RUNS[run];
  const out = []; let i = 0;
  while (i < run.length) {
    let j = run.length;
    for (; j > i + 1; j--) if (RUNS[run.slice(i, j)]) break;
    if (j > i + 1) { out.push(...RUNS[run.slice(i, j)]); i = j; }
    else { const c = run[i]; out.push(c === '々' ? out[out.length - 1] : (KDEF[c] || '?')); i++; }
  }
  return out;
}
function exKanji(w) { const seen = new Set(); return (w.ex.match(KRUN) || []).filter(r => !seen.has(r) && seen.add(r)).map(r => [r, hvRun(r)]); }
function kbHTML(w) {
  if (w.kb && w.kb.length) return `<div class="kb">${w.kb.map(([c, t]) => `<span><b class="jp">${esc(c)}</b><i>${esc(t)}</i></span>`).join('')}</div>`;
  return w.hv ? `<div class="hv">${esc(w.hv)}</div>` : '';
}
function exkHTML(w) {
  const k = exKanji(w); if (!k.length) return '';
  return `<div class="exk"><span class="exl">Hán Việt trong câu</span> ${k.map(([r, t]) => `<span class="exi"><b class="jp">${esc(r)}</b> ${esc(t.join(' '))}</span>`).join('')}</div>`;
}

// tranh của từ (tranh-tu.js). Chỉ hiện khi đã thấy nghĩa: trước khi lật ở các kiểu hỏi khác thì tranh sẽ lộ đáp án
function twHTML(w, chu) {
  const t = window.TranhTu && TranhTu(w.l, w.r); if (t) { // nền thẻ: chọn màu mà tranh không dùng, để hình nổi rõ
    let h = 0; for (const c of w.r) h = h * 31 + c.charCodeAt(0) >>> 0; let m = ''; for (let i = 0; i < 6 && !m; i++) if (!t.includes(Tranh.mau(h + i))) m = Tranh.mau(h + i);
    return `<span class="tw" style="--mau:${m || Tranh.mau(h)}">${t}</span>`; }
  return chu ? `<span class="tw chu" aria-hidden="true">${esc((w.k || w.r).replace(/[～、。\s]/g, '')[0] || 'あ')}</span>` : '';
}
const PH = { k2r: 'Gõ kana hoặc romaji…', m2w: 'Gõ từ tiếng Nhật…', listen: 'Gõ nghĩa tiếng Việt…', r2m: 'Gõ nghĩa tiếng Việt…' };
function front(w, dir) {
  const tag = `<span class="tag">Bài ${w.l}</span>`;
  const form = `<form class="ans" id="ansForm" autocomplete="off"><input id="ans" class="jp" type="text" lang="ja" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${PH[dir]}" aria-label="Đáp án của bạn"><button type="submit" class="pri">Kiểm tra</button></form>`;
  if (dir === 'm2w') return tag + twHTML(w) + `<div class="bigm">${esc(hoiNghia(w))}</div>${pbHTML(PB_NGHIA[w.id])}<div class="ask">Từ tiếng Nhật là gì?</div>` + form;
  if (dir === 'sent') return tag + `<div class="row" style="justify-content:center"><button type="button" class="pri" id="replay">Nghe lại câu</button><button type="button" id="showTx">Hiện chữ</button></div><div class="ex jp sentx hide" id="sentTx">${ruby(w.ex)}</div><div class="ask">Nghe cả câu như một cụm. Hiểu nghĩa rồi nhắc lại thành tiếng, sau đó lật thẻ.</div>`;
  if (dir === 'listen') return tag + `<button type="button" class="pri" id="replay">Nghe lại</button><div class="ask">Nghe và gõ nghĩa tiếng Việt</div>` + form;
  if (dir === 'r2m') return tag + `<div class="big jp">${esc(w.r)}</div>${pbHTML(PB_CHU[w.id])}<div class="ask">Nghĩa là gì?</div>` + form;
  return tag + `<div class="big jp">${esc(w.k || w.r)}</div>${pbHTML(PB_CHU[w.id])}<div class="ask">Đọc là gì? (nghĩ luôn cả nghĩa)</div>` + form;
}
function resultHTML() {
  if (!cur || !cur.typed) return '';
  return `<div class="res ${cur.ok ? 'ok' : 'bad'}">Bạn gõ: <b class="jp">${esc(cur.typed)}</b> · ${cur.ok ? 'Đúng' : 'Chưa đúng'}</div>`;
}
function back(w) {
  return `<span class="tag">Bài ${w.l}</span><span class="stamp">${memLabel(S.cards[w.id])}</span>${twHTML(w)}${resultHTML()}
  <div class="big jp">${esc(w.k || w.r)}</div>
  ${w.k ? `<div class="kana jp">${esc(w.r)}</div>` : ''}<div class="romaji">${esc(w.ro)}</div>
  ${kbHTML(w)}<div class="mean">${ruby(w.m)}</div>
  <div class="ex jp">${ruby(w.ex)}</div><div class="vi">${esc(w.vi)}</div>${exkHTML(w)}
  <div class="row" style="justify-content:center">${canListen() ? '<button type="button" id="sayW">Nghe từ</button><button type="button" id="sayE">Nghe câu</button>' : ''}<button type="button" class="mic" id="micE">Nói thử câu</button></div><div class="micout" id="mo-card"></div>
  <div class="gwrap" data-id="${esc(w.id)}">${gramHTML(w)}</div>`;
}
/* Hoàn tác thẻ vừa chấm: chụp lại thẻ, hàng đợi, số đếm trước khi chấm; bấm thì trả về đúng như cũ, thẻ mở sẵn để chấm lại */
const DEM_MOI = [['cards', 'newDay', 'newCount'], ['gcards', 'gNewDay', 'gNewCount']];
function chup(kho, id, phan) {
  const t = today(), p = plan(), c = (S[kho] || {})[id];
  return { kho, id, phan, t, c: c && Object.assign({}, c), ngay: S.days[t] || 0, xong: p.done[phan], dem: DEM_MOI.map(([, d, n]) => S[d] === t ? S[n] || 0 : 0) };
}
// chấm xong thì ghi lại đúng phần lần chấm này đã thêm, để hoàn tác chỉ bớt phần đó (cửa sổ khác có thể đã học thêm)
const chamXong = x => { x.them = [(S.days[x.t] || 0) - x.ngay, ...DEM_MOI.map(([, d, n], i) => S[d] === x.t ? (S[n] || 0) - x.dem[i] : 0)]; const u = (S[x.kho][x.id] || {}).u; if (u !== (x.c || {}).u) x.u = u; };
function traLai(x) {
  const p = plan(), luc = Date.now(), huy = (k, tu) => { p.huy = p.huy || {}; p.huy[k] = [tu, luc]; };
  if (x.u && (S[x.kho][x.id] || {}).u === x.u) { if (x.c) S[x.kho][x.id] = x.c; else delete S[x.kho][x.id]; huy(x.kho + ':' + x.id, (x.c || {}).u || 0); }
  if (p.day === x.t && x.them.some(Boolean)) p.tru = x.them.map((n, i) => n + ((p.tru || [])[i] || 0));
  if (!(S.days[x.t] = Math.max(0, (S.days[x.t] || 0) - x.them[0]))) delete S.days[x.t];
  DEM_MOI.forEach(([, d, n], i) => { if (S[d] === x.t) S[n] = Math.max(0, (S[n] || 0) - x.them[i + 1]); });
  if (!x.xong && p.day === x.t && p.done[x.phan]) { delete p.done[x.phan]; huy('plan:' + x.phan, 0); } save();
}
const nutHT = () => $('#undoBtn').classList.toggle('hide', !luu);
function hoanTac() {
  if (!luu) return; const x = luu; luu = null; traLai(x);
  Q = x.Q; cur = x.cur; sess = x.sess; $('#done').classList.add('hide'); $('#home').classList.add('hide'); $('#sess').classList.remove('hide');
  $('#pbar').style.width = Math.round(sess.done / Math.max(1, sess.total) * 100) + '%'; $('#demThe').textContent = Math.min(sess.done + 1, sess.total) + '/' + sess.total;
  flipped = true; AU.speaking && auStop(); nutHT(); matSau(); scrollTo(0, 0);
}
function next() {
  nutHT();
  $('#pbar').style.width = (sess.total ? Math.round(sess.done / sess.total * 100) : 100) + '%';
  cur = Q.shift();
  if (!cur) { finish(); return; }
  flipped = false; $('#demThe').textContent = Math.min(sess.done + 1, sess.total) + '/' + sess.total;
  cur.gt = !!(cur.isNew && !cur.daXem && !S.cards[cur.w.id]); $('#flipBtn').textContent = cur.gt ? 'Tiếp, lát nữa hỏi lại' : 'Lật thẻ';
  if (cur.gt) return gioiThieu();
  cur.dir = pickDir(cur.w);
  $('#card').classList.remove('swipeable'); $('#card').style.transform = ''; $('#card').style.opacity = ''; viewIn($('#card'));
  $('#card').innerHTML = front(cur.w, cur.dir);
  $('#grades').classList.add('hide'); $('#flipRow').classList.remove('hide');
  if (cur.dir === 'listen') { speak(cur.w.r); $('#replay').addEventListener('click', () => speak(cur.w.r)); }
  if (cur.dir === 'sent') { const t = readOf(cur.w.ex); speak(t); $('#replay').addEventListener('click', () => speak(t)); $('#showTx').addEventListener('click', e => { $('#sentTx').classList.remove('hide'); e.target.remove(); }); }
  if ($('#ansForm')) $('#ansForm').addEventListener('submit', e => { e.preventDefault(); flip(); });
  if ($('#ans') && matchMedia('(hover: hover)').matches) $('#ans').focus({ preventScroll: true });
}
// Từ mới chưa gặp bao giờ thì chưa hỏi: cho xem mặt chữ, nghĩa, câu ví dụ; vài thẻ sau mới hỏi
function gioiThieu() {
  const w = cur.w, c = $('#card'); c.classList.remove('swipeable'); c.style.transform = c.style.opacity = ''; viewIn(c);
  c.innerHTML = back(w); c.querySelector('.stamp').textContent = 'Từ mới'; nutThe(w);
  $('#grades').classList.add('hide'); $('#flipRow').classList.remove('hide'); if (canListen()) speak(w.r);
}
function nutThe(w) {
  if ($('#sayW')) { $('#sayW').addEventListener('click', () => speak(w.r)); $('#sayE').addEventListener('click', () => speak(readOf(w.ex))); }
  $('#micE').addEventListener('click', () => micStart(w.ex, $('#mo-card'), $('#micE')));
}
function flip() {
  if (!cur || flipped) return;
  if (cur.gt) { cur.gt = false; cur.daXem = true; Q.splice(Math.min(3, Q.length), 0, cur); next(); return; }
  flipped = true;
  const w = cur.w, inp = $('#ans');
  cur.typed = inp ? inp.value.trim() : '';
  cur.ok = cur.typed ? (cur.dir === 'listen' || cur.dir === 'r2m' ? checkMeaning(w, cur.typed) : checkWord(w, cur.typed, { kanaOnly: cur.dir === 'k2r' })) : null;
  matSau();
}
function matSau() {
  const w = cur.w, the = $('#card'); the.style.transform = the.style.opacity = ''; the.innerHTML = back(w); xoayVao(the);
  nutThe(w);
  if (cur.prac) { $('#t0').textContent = 'ôn lại ngay'; $('#t1').textContent = 'luyện thêm'; $('#t2').textContent = 'luyện thêm'; }
  else { const c = S.cards[w.id]; $('#t0').textContent = cur.again ? 'ôn lại ngay' : days(fPreview(c, 1)); $('#t1').textContent = cur.again ? 'xong' : days(fPreview(c, 3)); $('#t2').textContent = cur.again ? 'xong' : days(fPreview(c, 4)); }
  $('#flipRow').classList.add('hide'); $('#grades').classList.remove('hide');
  $('#card').insertAdjacentHTML('beforeend', '<span class="swipehint no" aria-hidden="true">Quên</span><span class="swipehint ok" aria-hidden="true">Nhớ</span>'); $('#card').classList.add('swipeable'); bindSwipe();
  if (!$('#swipeTip')) $('#grades').insertAdjacentHTML('afterend', '<p class="swipetip" id="swipeTip">Mẹo: kéo thẻ sang phải nếu nhớ, sang trái nếu quên.</p>');
  document.querySelectorAll('#grades button').forEach(b => b.classList.remove('sug'));
  if (cur.typed) { const s = $(`#grades button[data-g="${cur.ok ? 1 : 0}"]`); s.classList.add('sug'); s.focus({ preventScroll: true }); }
}
function bindGram(root) {
  root.addEventListener('click', e => {
    const b = e.target.closest('.gbtn'); if (!b) return;
    e.stopPropagation();
    const box = b.nextElementSibling, open = box.classList.toggle('hide') === false;
    b.setAttribute('aria-expanded', open);
  });
}
function grade(g) {
  if (!cur || !flipped) return;
  const w = cur.w, t = today(); luu = Object.assign(chup('cards', w.id, 'voc'), { Q: Q.map(x => Object.assign({}, x)), cur, sess: Object.assign({}, sess) });
  if (cur.again) { if (g === 0) Q.push({ w, again: true, prac: cur.prac }); else sess.done++; chamXong(luu); next(); return; }
  if (cur.prac) { if (g === 0) { Q.push({ w, again: true, prac: true }); sess.total++; } else sess.ok++; S.days[t] = (S.days[t] || 0) + 1; sess.done++; chamXong(luu); save(); next(); return; }
  if (cur.isNew && !S.cards[w.id]) { newLeft(); S.newCount++; }
  const c = fsrsNext(S.cards[w.id], g === 0 ? 1 : g === 2 ? 4 : 3, t);
  if (g === 0) { c.lapses = (c.lapses || 0) + 1; Q.push({ w, again: true }); sess.total++; }
  else sess.ok++;
  c.n++; c.u = Date.now(); c.m7 = g ? +(ngayCach(S.cards[w.id], t) >= 7 || thuoc(S.cards[w.id])) : 0; S.cards[w.id] = c; S.days[t] = (S.days[t] || 0) + 1;
  sess.done++; chamXong(luu); save(); next();
}
function finish() {
  $('#sess').classList.add('hide');
  if (sess.plan && sess.day === today() || sess.total && !stepInfo('voc').n) planDone('voc'); // phiên bắt đầu hôm trước: ngày mới còn thẻ thì chưa xong // học ngoài kế hoạch mà hết thẻ thì cũng là xong
  const t = today(), bars = Array.from({ length: 28 }, (_, i) => S.days[t - 27 + i] || 0), learned = W.filter(daThuoc).length;
  $('#done').innerHTML = `<div class="ve" id="ve"><div class="vf" id="veF"><div class="the-mau vt" style="--mau:${Tranh.mauTheo.vang}"><span class="vn">Sổ từ N5</span><span class="stamp">済（す）み</span>${Tranh('daruma')}<div class="bigm">Xong phiên!</div><p class="mean">${sess.tu} từ · nhớ ngay ${sess.ok} từ</p></div>
      <div class="vb"><div class="vm" role="img" aria-label="28 ngày gần nhất, học ${bars.filter(Boolean).length} ngày">${bars.map((n, i) => `<i style="--i:${i};flex-grow:${n ? Math.min(5, 1.5 + n / 12) : .7}" class="${n ? i === 27 ? 'on now' : 'on' : ''}"></i>`).join('')}</div><small>${streak()} ngày liên tiếp${sess.prac ? ' · luyện thêm, lịch ôn không đổi' : ''}</small></div></div>
    <div class="vk" id="veK"><b>Tổng kết hôm nay</b><dl><dt>Từ vừa học</dt><dd>${sess.tu}</dd><dt>Nhớ ngay</dt><dd>${sess.ok}</dd><dt>Lượt ôn hôm nay</dt><dd>${S.days[t] || 0}</dd><dt>Từ đã thuộc</dt><dd>${learned}/${W.length}</dd><dt>Chuỗi học</dt><dd>${streak()} ngày</dd></dl></div></div>
    <button type="button" id="veLat" aria-pressed="false">Lật vé</button><div class="pnext">${sess.plan ? planNextBtn() : ''}<button class="${sess.plan && planNext() ? '' : 'pri'}" type="button" id="backHome">Về trang học</button></div>${luu ? '<button type="button" id="undoXong">Hoàn tác thẻ cuối</button>' : ''}`;
  $('#undoXong')?.addEventListener('click', hoanTac);
  const lat = on => { $('#ve').classList.toggle('lat', on); $('#veLat').setAttribute('aria-pressed', on); $('#veLat').textContent = on ? 'Lật lại' : 'Lật vé'; $('#veF').inert = on; $('#veK').inert = !on; };
  lat(false); $('#ve').addEventListener('click', () => lat(!$('#ve').classList.contains('lat'))); $('#veLat').addEventListener('click', () => lat(!$('#ve').classList.contains('lat')));
  $('#done').classList.remove('hide');
  $('#backHome').addEventListener('click', () => { luu = null; $('#done').classList.add('hide'); $('#home').classList.remove('hide'); renderHome(); });
  renderHome();
}
function quit() { Q = []; cur = luu = null; $('#sess').classList.add('hide'); $('#home').classList.remove('hide'); renderHome(); }
bindGram($('#card'));
$('#startBtn').addEventListener('click', startSess);
$('#flipBtn').addEventListener('click', flip);
$('#quitBtn').addEventListener('click', quit);
$('#undoBtn').addEventListener('click', hoanTac);
$('#grades').addEventListener('click', e => { const b = e.target.closest('button[data-g]'); if (b) grade(+b.dataset.g); });
document.addEventListener('keydown', e => {
  if ($('#sess').classList.contains('hide') || $('#v-on-tap').classList.contains('hide')) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && luu && !(e.target.value)) { e.preventDefault(); hoanTac(); return; }
  if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.target.isContentEditable) return;
  if (e.key === ' ' || e.key === 'Enter') { if (e.target.closest('button,a,summary')) return; if (!flipped) { e.preventDefault(); flip(); } }
  else if (['1', '2', '3'].includes(e.key) && flipped) { e.preventDefault(); grade(+e.key - 1); }
});

let fL = 0;
// Các thể của động từ, để gõ 食べる, taberu hay のんで đều ra. Nhóm 2 kết thúc bằng い đoạn phải liệt kê, còn lại suy ra từ đuôi
const NHOM2 = ['起きます', '降ります:おります', '浴びます', '見ます', 'います', '借ります', '足ります', 'できます', '着ます'], HANG = { い: 'うわ', き: 'くか', ぎ: 'ぐが', し: 'すさ', ち: 'つた', に: 'ぬな', び: 'ぶば', み: 'むま', り: 'るら' };
function theDT(w) {
  if (w.th !== undefined) return w.th; const v = w.k || w.r; w.th = null;
  if (!/ます$/.test(w.r) || /[\s～]|ございます|いらっしゃ|お願い|お世話|失礼|いただき|おねがい/.test(v)) return null;
  const n2 = NHOM2.includes(v) || NHOM2.includes(v + ':' + w.r), suru = v === 'します' || /([一-鿿]{2}|ー|物)します$/.test(v), kuru = /来ます$/.test(v), iku = /行きます$/.test(v), c = w.r.slice(-3, -2);
  const chia = (s, kanji) => {
    const g = s.slice(0, -2), x = g.slice(0, -1);
    if (suru) return ['する', 'して', 'しない', 'した'].map(y => x + y);
    if (kuru) return ['くる', 'きて', 'こない', 'きた'].map(y => x + (kanji ? '来' + y.slice(1) : y));
    if (n2 || 'えけげせぜてでねべめれへ'.includes(c)) return ['る', 'て', 'ない', 'た'].map(y => g + y);
    const h = HANG[c]; if (!h) return null;
    const te = iku ? 'って' : { い: 'って', ち: 'って', り: 'って', み: 'んで', び: 'んで', に: 'んで', き: 'いて', ぎ: 'いで', し: 'して' }[c];
    return [x + h[0], x + te, w.r === 'あります' ? 'ない' : x + h[1] + 'ない', x + te.slice(0, -1) + (te.endsWith('で') ? 'だ' : 'た')];
  };
  const a = chia(v, !!w.k), b = chia(w.r, false);
  return w.th = a && b ? { k: a, r: b, ro: b.map(x => romaji(x).replace(/[\s']/g, '')) } : null;
}
// Chấm điểm một từ với câu tìm: trùng hẳn > trọn từ > đầu từ. So theo từ trọn vẹn để "ăn" không ra "nhân", "bạn"; gõ có dấu thì phải đúng dấu
function timTu(q0) {
  const q1 = nuaGoc(q0).toLowerCase().normalize('NFC').replace(/\s+/g, ' '), q = norm(q1), dau = q !== q1, ja = /[ぁ-ヿ一-鿿々]/.test(q1), qh = hira(q1), lien = q.replace(/([aeiou])-/g, '$1$1').replace(/[\s'-]/g, '');
  const bd = q1 === norm(q1), noi = tachTu(q1, bd).join(' '), noiCo = tachTu(q1).join(' '); // cách nói gần nghĩa: dùng chung bảng với phần chấm
  const tach = s => ' ' + s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}\p{M}]+/gu, ' ').trim() + ' ';
  return w => {
    const th = theDT(w), bo = s => s.replace(/［な］|[～\s]/g, '');
    if (ja) { const a = [bo(w.k), bo(hira(w.r)), ...hanCua(w).flatMap(dangTu).map(bo), ...(th ? [...th.k, ...th.r] : [])], z = bo(qh), y = bo(q1); if (a.includes(z) || a.includes(y)) return 9; if (a.some(x => x.startsWith(z) || x.startsWith(y))) return 6; return a.some(x => x.includes(z) || x.includes(y)) ? 4 : 0; }
    let d = 0; const m = tach(w.m + ' | ' + w.hv), mm = dau ? m : norm(m), z = dau ? q1 : q;
    if (norm(w.m) === q && (!dau || w.m.toLowerCase() === q1)) d = 9; else if (mm.startsWith(' ' + z + ' ')) d = 8; else if (mm.includes(' ' + z + ' ')) d = 7; else if (z.length > 1 && mm.includes(' ' + z)) d = 3;
    if (noi) { const N = cacNghia(w); if (N[bd ? 'khong' : 'co'].includes(noi) || N[bd ? 'ganKhong' : 'ganCo'].includes(noi) || N.ganCo.includes(noiCo)) d = Math.max(d, 8); }
    if (!dau && lien) { const ro = [w.ro.replace(/[\s']/g, ''), w.roCu.replace(/[\s']/g, ''), ...(th ? th.ro : [])]; if (ro.includes(lien)) d = 9; else if (lien.length > 1 && ro.some(x => x.startsWith(lien))) d = Math.max(d, 5); else if (lien.length > 2 && ro.some(x => x.includes(lien))) d = Math.max(d, 2); }
    return d;
  };
}
function itemHTML(w) {
  return `<div class="item" data-id="${esc(w.id)}"><button type="button" class="ihead" aria-expanded="false">${twHTML(w, 1)}
    <span class="ik jp">${esc(w.k || w.r)}</span><span class="ir jp">${w.k ? esc(w.r) : ''}</span>
    <span class="im"><span class="ihv">${esc(w.hv)}</span> ${ruby(w.m)}</span><i class="dot b${boxOf(w.id)}" title="${boxOf(w.id) ? 'Hộp ' + boxOf(w.id) : 'Chưa học'}"></i></button>
    </div>`;
}
function ibodyHTML(w) {
  return `<div class="ibody"><div class="romaji">${esc(w.ro)} · Bài ${w.l}</div>${theDT(w) ? `<div class="note the">Các thể: <span class="jp">${theDT(w).k.map(esc).join(' · ')}</span></div>` : ''}${w.kb ? kbHTML(w) : ''}<div class="ex jp">${ruby(w.ex)}</div><div class="vi">${esc(w.vi)}</div>${exkHTML(w)}
    <div class="gwrap">${gramHTML(w)}</div>
    <div class="row">${canListen() ? '<button type="button" data-a="w">Nghe từ</button><button type="button" data-a="e">Nghe câu</button>' : ''}${S.cards[w.id] ? '' : '<button type="button" data-a="add">Đưa vào ôn hôm nay</button>'}</div></div>`;
}
function bindList(el) {
  el.onclick = e => {
    const it = e.target.closest('.item'); if (!it) return; const w = byId[it.dataset.id];
    const a = e.target.closest('button[data-a]');
    if (a) { if (a.dataset.a === 'gram') { const box = a.nextElementSibling; a.setAttribute('aria-expanded', !box.classList.toggle('hide')); } else if (a.dataset.a === 'w') speak(w.r); else if (a.dataset.a === 'e') speak(readOf(w.ex)); else { S.cards[w.id] = { b: 1, due: today(), lapses: 0, n: 0 }; save(); a.remove(); it.querySelector('.dot').className = 'dot b1'; renderHome(); } return; }
    if (e.target.closest('.ihead')) { if (!it.querySelector('.ibody')) it.insertAdjacentHTML('beforeend', ibodyHTML(w)); const o = it.classList.toggle('open'); it.querySelector('.ihead').setAttribute('aria-expanded', o); }
  };
}
function renderList() {
  const q = $('#q').value.trim(), cham = q ? timTu(q) : null;
  let res = W.filter(w => !fL || w.l === fL);
  if (cham) res = res.map(w => [cham(w), w]).filter(x => x[0]).sort((a, b) => b[0] - a[0] || a[1].l - b[1].l).map(x => x[1]);
  $('#count').textContent = `${res.length} từ` + (q || fL ? ` / ${W.length}` : '');
  listRest = res.slice(LIST_N); listIO?.disconnect();
  $('#list').innerHTML = res.length ? res.slice(0, LIST_N).map(itemHTML).join('') : '<p class="empty">Không thấy từ nào. Thử gõ cách khác, ví dụ không dấu hoặc romaji.</p>';
  if (listRest.length) { listIO = listIO || new IntersectionObserver(x => { if (x.some(y => y.isIntersecting)) listMore(); }, { rootMargin: '1200px 0px' }); listIO.observe($('#list').lastElementChild); }
}
// 644 từ mà dựng một lần thì mở tab bị khựng: dựng 30 từ đầu, cuộn gần tới cuối thì dựng tiếp
const LIST_N = 30; let listRest = [], listIO = null;
function listMore() { listIO.disconnect(); if (!listRest.length) return; $('#list').insertAdjacentHTML('beforeend', listRest.splice(0, LIST_N).map(itemHTML).join('')); if (listRest.length) listIO.observe($('#list').lastElementChild); }
$('#lchips').innerHTML = ['Tất cả'].concat(Array.from({ length: MAXL }, (_, i) => 'Bài ' + (i + 1))).map((t, i) => `<button type="button" class="chip" data-l="${i}" aria-pressed="${i === 0}">${t}</button>`).join('');
$('#lchips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; fL = +b.dataset.l; document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c === b)); renderList(); });
$('#q').addEventListener('input', renderList);
bindList($('#list')); bindList($('#hard'));

function renderProgress() {
  const t = today();
  const dangHoc = w => boxOf(w.id) > 0 && !daThuoc(w), learned = W.filter(daThuoc).length, learning = W.filter(dangHoc).length;
  const o = a => a.map(([b, s]) => `<div class="fig1"><b>${b}</b><span>${s}</span></div>`).join(''), dem = x => Object.keys(x || {}).length;
  $('#pfigs').innerHTML = o([[learned, 'từ đã thuộc / ' + W.length], [Object.values(S.gdone || {}).filter(Boolean).length + ' / 25', 'bài ngữ pháp đã học'], [dem(S.tests) + ' / 7', 'đề đã làm']]);
  $('#pfigs2').innerHTML = o([[streak(), 'ngày học liên tiếp'], [S.days[t] || 0, 'lượt ôn hôm nay'], [learning, 'từ đang học'], [dueList().length, 'thẻ đến hạn hôm nay'], [dem(S.gquiz) + ' / 25', 'bài đã làm bài tập'], [dem(S.gcards), 'thẻ ngữ pháp đang ôn']]);
  let h = '';
  for (let l = 1; l <= MAXL; l++) {
    const ws = W.filter(w => w.l === l), a = ws.filter(daThuoc).length, b = ws.filter(dangHoc).length;
    h += `<div class="lrow"><span>Bài ${l}</span><span class="lbar"><i class="a" style="width:${a / ws.length * 100}%"></i><i class="b" style="width:${b / ws.length * 100}%"></i></span><span class="num">${a} / ${ws.length}</span></div>`;
  }
  $('#lessons').innerHTML = h;
  let c = '';
  for (let d = t - 27; d <= t; d++) { const n = S.days[d] || 0; c += `<i class="${n === 0 ? '' : n < 10 ? 'l1' : n < 30 ? 'l2' : 'l3'}" title="${n} lượt"></i>`; }
  $('#cal').innerHTML = c;
  const hard = W.filter(w => S.cards[w.id] && S.cards[w.id].lapses > 0).sort((a, b) => S.cards[b.id].lapses - S.cards[a.id].lapses).slice(0, 12);
  $('#hard').innerHTML = hard.length ? hard.map(itemHTML).join('') : '<p class="empty">Chưa có từ nào bị quên. Cứ học tiếp nhé.</p>';
}
/* Sao lưu một chạm và chuyển tiến độ giữa hai máy (file hoặc mã). Mọi thứ nằm trên máy, không gửi đi đâu. */
const BK_KEY = KEY + '.saoluu'; // ngày sao lưu gần nhất, riêng cho từng máy nên không nằm trong tiến độ
const lastBk = () => { try { return +localStorage.getItem(BK_KEY) || 0; } catch (e) { return 0; } };
const bkSay = t => { $('#bkNote').textContent = t; const r = $('#bkRowNote'); if (r) r.textContent = t; };
const nCards = s => Object.keys(s.cards || {}).length;
const hasWork = () => nCards(S) + Object.keys(S.days || {}).length + Object.keys(S.gcards || {}).length > 0;
function bkDone(msg) { try { localStorage.setItem(BK_KEY, Date.now()); } catch (e) {} renderBkRow(); bkSay(msg); }
const bkText = () => JSON.stringify({ app: 'so-tu-n5', at: Date.now(), state: S });
async function backup() {
  const d = new Date(), name = `so-tu-n5-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, txt = bkText();
  // điện thoại: mở bảng Chia sẻ (AirDrop, Zalo, Lưu vào Tệp); máy tính: tải file xuống
  if (matchMedia('(pointer:coarse)').matches) for (const [ext, type] of [['.json', 'application/json'], ['.txt', 'text/plain']]) {
    let f; try { f = new File([txt], name + ext, { type }); if (!navigator.canShare || !navigator.canShare({ files: [f] })) continue; } catch (e) { continue; }
    try { await navigator.share({ files: [f] }); bkDone(`Đã sao lưu ${nCards(S)} thẻ từ.`); return; } catch (e) { if (e && e.name === 'AbortError') { bkSay('Chưa sao lưu: bảng chia sẻ đã đóng.'); return; } }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = name + '.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  bkDone(`Đã tải file ${name}.json (${nCards(S)} thẻ từ).`);
}
const isMap = x => !!x && typeof x === 'object' && !Array.isArray(x);
// Đọc và kiểm tra bản sao lưu TRƯỚC khi đụng tới tiến độ đang có
function readBackup(o) {
  const st = o && o.state ? o.state : o;
  if (!isMap(st) || st.v !== 1 || !isMap(st.cards)) return null;
  for (const k of ['days', 'gcards', 'deep', 'gdone', 'gquiz', 'reads', 'tests', 'tk1', 'tk2', 'gdT', 'settings']) if (st[k] != null && !isMap(st[k])) return null;
  for (const m of [st.cards, st.gcards || {}]) for (const k in m) if (!isMap(m[k]) || !Number.isFinite(m[k].b) || !Number.isFinite(m[k].due)) return null;
  for (const k in (st.deep || {})) if (!Array.isArray(st.deep[k])) return null;
  return st;
}
function takeBackup(o) {
  const st = readBackup(o); if (!st) { bkSay('Đây không phải bản sao lưu của Sổ từ N5, hoặc file bị hỏng. Tiến độ trên máy vẫn giữ nguyên.'); return false; }
  const n0 = nCards(S), m = mergeState(Object.assign({}, S, { baseAt: 0 }), Object.assign({}, st, { baseAt: 0 }));
  if (hasWork()) m.baseAt = Date.now(); else m.baseAt = st.baseAt; // máy trống thì giữ nguyên bản gốc
  const err = saveErr, lk = locked; locked = false; if (/bị hỏng/.test(saveErr)) saveErr = '';
  adopt(m); if (!save()) { if (lk) { locked = lk; saveErr = err; } warnUI(); bkSay('Đã đọc được bản sao lưu nhưng máy chưa lưu được. Hãy giải phóng bộ nhớ rồi thử lại.'); return false; }
  warnUI(); applySettings(); renderAll(); renderProgress();
  bkSay(`Đã nhận ${nCards(st)} thẻ từ. Máy này hiện có ${nCards(S)} thẻ (trước đó ${n0}).`); return true;
}
/* Mã chuyển máy: tiến độ nén lại thành chữ, bắt đầu bằng N5Z (đã nén) hoặc N5T (máy cũ không nén được) */
const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64 = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const pipe = async (u, tr) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(tr)).arrayBuffer());
async function makeCode() { const u = new TextEncoder().encode(bkText()); return typeof CompressionStream === 'undefined' ? 'N5T.' + b64(u) : 'N5Z.' + b64(await pipe(u, new CompressionStream('gzip'))); }
async function readCode(t) {
  t = String(t).trim(); if (t[0] === '{') return JSON.parse(t);
  t = t.replace(/\s+/g, ''); const u = unb64(t.slice(4));
  if (t.startsWith('N5T.')) return JSON.parse(new TextDecoder().decode(u));
  if (t.startsWith('N5Z.')) return JSON.parse(new TextDecoder().decode(await pipe(u, new DecompressionStream('gzip'))));
  throw new Error('không phải mã');
}
async function takeText(t) { let o = null; try { o = await readCode(t); } catch (e) {} const ok = takeBackup(o); if (ok) { $('#codeWrap').classList.add('hide'); $('#codeBox').value = ''; } return ok; }
$('#bkBtn').addEventListener('click', backup);
$('#rsBtn').addEventListener('click', () => $('#rsFile').click());
$('#rsFile').addEventListener('change', async e => { const f = e.target.files && e.target.files[0]; if (!f) return; const txt = await f.text().catch(() => ''); e.target.value = ''; await takeText(txt); });
$('#cpBtn').addEventListener('click', async () => {
  const p = makeCode(), ok = () => bkSay('Đã sao chép mã. Gửi sang máy kia (Zalo, Ghi chú…), sao chép ở đó rồi bấm Dán mã.');
  // Safari chỉ cho sao chép ngay lúc chạm, nên đưa lời hứa vào thẳng ClipboardItem
  try { await navigator.clipboard.write([new ClipboardItem({ 'text/plain': p.then(t => new Blob([t], { type: 'text/plain' })) })]); return ok(); } catch (e) {}
  const code = await p; try { await navigator.clipboard.writeText(code); return ok(); } catch (e) {}
  $('#codeWrap').classList.remove('hide'); $('#codeBox').value = code; $('#codeBox').select(); bkSay('Máy không cho sao chép tự động: mã nằm ở ô bên dưới, hãy chọn và sao chép.');
});
$('#ptBtn').addEventListener('click', async () => {
  let t = ''; try { t = (await navigator.clipboard.readText()).trim(); } catch (e) {}
  if (/^(N5[ZT]\.|\{)/.test(t)) { await takeText(t); return; }
  $('#codeWrap').classList.remove('hide'); $('#codeBox').value = ''; $('#codeBox').focus(); bkSay('Dán mã vào ô bên dưới rồi bấm Nhận mã này.');
});
$('#codeOk').addEventListener('click', () => takeText($('#codeBox').value));
// Hàng nhỏ ở Hôm nay: máy trống thì chỉ chỗ nhận tiến độ; có tiến độ thì nhắc sao lưu mỗi 7 ngày
function renderBkRow() {
  const el = $('#bkRow'); if (!el) return; const lb = lastBk(), days = Math.floor((Date.now() - lb) / 864e5);
  if (!hasWork()) el.innerHTML = '<div class="bkrow"><div><b>Đã học ở máy khác?</b><small>Nhận tiến độ từ file sao lưu để học tiếp</small></div><button type="button" data-bk="in">Nhận</button></div>';
  else if (days >= 7) el.innerHTML = `<div class="bkrow"><div><b>Sao lưu tiến độ</b><small id="bkRowNote">${lb ? `Lần trước ${days} ngày trước` : 'Chưa sao lưu lần nào'} · tiến độ chỉ nằm trên máy này</small></div><button type="button" class="pri" data-bk="out">Sao lưu</button></div>`;
  else el.innerHTML = '';
}
$('#bkRow').addEventListener('click', e => { const b = e.target.closest('[data-bk]'); if (!b) return; if (b.dataset.bk === 'out') backup(); else { location.hash = 'tien-do'; setTimeout(() => $('#rsBtn').scrollIntoView({ block: 'center' }), 60); } });
let resetArm = null;
$('#resetBtn').addEventListener('click', () => {
  if (!resetArm) { $('#resetBtn').textContent = 'Bấm lần nữa để xóa'; $('#resetNote').textContent = 'Thao tác này không hoàn tác được.'; resetArm = setTimeout(() => { resetArm = null; $('#resetBtn').textContent = 'Xóa toàn bộ tiến độ'; $('#resetNote').textContent = ''; }, 4000); return; }
  clearTimeout(resetArm); resetArm = null; const st = S.settings, stT = S.stT; S = fresh(); S.settings = st; if (stT) S.stT = stT; S.baseAt = Date.now(); save(); tState = null; boDe();
  $('#resetBtn').textContent = 'Xóa toàn bộ tiến độ'; $('#resetNote').textContent = 'Đã xóa.'; renderAll();
});

const LESSONS = [
{ l: 1, t: 'Giới thiệu bản thân',
  p: [
    { n: 'N1 は N2 です', d: '"N1 là N2". は đọc là "wa", đánh dấu chủ đề của câu. です đặt cuối câu để lịch sự.',
      ex: [['私（わたし）は ナムです。', 'Tôi là Nam.'], ['田中（たなか）さんは 会社員（かいしゃいん）です。', 'Anh Tanaka là nhân viên công ty.']] },
    { n: 'N1 は N2 じゃ ありません', d: 'Phủ định: "N1 không phải là N2". Trong văn viết hoặc khi trang trọng dùng では ありません.',
      ex: [['私（わたし）は 学生（がくせい）じゃ ありません。', 'Tôi không phải là sinh viên.'], ['田中（たなか）さんは 先生（せんせい）では ありません。', 'Anh Tanaka không phải là giáo viên.']] },
    { n: 'S か (câu hỏi)', d: 'Thêm か vào cuối câu để thành câu hỏi, lên giọng ở cuối. Với câu hỏi có/không, trả lời: はい、～です／いいえ、～じゃ ありません. Câu hỏi có từ để hỏi (だれ, 何（なん）, おいくつ…) thì trả lời thẳng thông tin, không dùng はい／いいえ.',
      ex: [['「田中（たなか）さんは 会社員（かいしゃいん）ですか。」「はい、会社員（かいしゃいん）です。」', '"Anh Tanaka là nhân viên công ty à?" — "Vâng, là nhân viên công ty."'], ['「ナムさんは 先生（せんせい）ですか。」「いいえ、先生（せんせい）じゃ ありません。」', '"Anh Nam là giáo viên à?" — "Không, không phải giáo viên."']] },
    { n: 'N も', d: '"Cũng". も đứng thay vào chỗ của は khi thông tin giống câu trước.',
      ex: [['「私（わたし）は 会社員（かいしゃいん）です。」「私（わたし）も 会社員（かいしゃいん）です。」', '"Tôi là nhân viên công ty." — "Tôi cũng là nhân viên công ty."']] },
    { n: 'N1 の N2 (thuộc về tổ chức)', d: 'の nối hai danh từ: N2 thuộc N1 (công ty, trường…).',
      ex: [['私（わたし）は ガス会社（がいしゃ）の 社員（しゃいん）です。', 'Tôi là nhân viên của một công ty gas.'], ['ハノイ大学（だいがく）の 学生（がくせい）です。', 'Tôi là sinh viên Đại học Hà Nội.']] },
    { n: '～さん・何歳（なんさい）／おいくつ', d: 'さん gắn sau tên người khác, không dùng cho chính mình. Hỏi tuổi: 何歳（なんさい）ですか; lịch sự hơn: おいくつですか.',
      ex: [['「失礼（しつれい）ですが、おいくつですか。」「30歳（さんじゅっさい）です。」', '"Xin lỗi, anh bao nhiêu tuổi ạ?" — "Tôi 30 tuổi."']] }
  ],
  k: { t: 'Lần đầu gặp đối tác người Nhật', s: [['田中', 'Tanaka'], ['ナム', 'Nam']],
    lines: [
      ['田中', 'はじめまして。田中（たなか）です。', 'Rất hân hạnh. Tôi là Tanaka.'],
      ['ナム', 'はじめまして。ナムです。ベトナムから 来（き）ました。', 'Rất hân hạnh. Tôi là Nam. Tôi đến từ Việt Nam.'],
      ['田中', 'ナムさんは エンジニアですか。', 'Anh Nam là kỹ sư à?'],
      ['ナム', 'いいえ、エンジニアじゃ ありません。営業（えいぎょう）です。', 'Không, tôi không phải kỹ sư. Tôi làm kinh doanh.'],
      ['田中', 'そうですか。私（わたし）も 営業（えいぎょう）です。', 'Vậy à. Tôi cũng làm kinh doanh.'],
      ['ナム', 'どうぞ よろしく お願（ねが）いします。', 'Rất mong được anh giúp đỡ.'],
      ['田中', 'こちらこそ、よろしく お願（ねが）いします。', 'Tôi cũng vậy, mong được giúp đỡ.']
    ],
    n: ['はじめまして chỉ nói ở lần gặp đầu tiên; người Nhật thường cúi chào khi nói câu này.', 'Tự giới thiệu theo thứ tự: tên → nơi đến (～から 来（き）ました) → nghề → よろしく お願（ねが）いします.', 'Không gắn さん vào tên mình: nói "ナムです", không nói "ナムさんです".', 'こちらこそ = "chính tôi mới phải nói vậy", câu đáp lịch sự cho よろしく.'] } },

{ l: 2, t: 'Đồ vật, tặng quà',
  p: [
    { n: 'これ／それ／あれ', d: 'Đại từ chỉ vật, đứng một mình như danh từ. これ: gần người nói; それ: gần người nghe; あれ: xa cả hai.',
      ex: [['これは 辞書（じしょ）です。', 'Đây là từ điển.'], ['それは 何（なん）ですか。', 'Đó là cái gì?']] },
    { n: 'この／その／あの + N', d: 'Phải có danh từ đi kèm phía sau. Không nói "この は".',
      ex: [['この 本（ほん）は 私（わたし）のです。', 'Quyển sách này là của tôi.'], ['あの 人（ひと）は だれですか。', 'Người kia là ai?']] },
    { n: 'そうです／そうじゃ ありません', d: 'Trả lời ngắn cho câu hỏi danh từ: "đúng vậy / không phải vậy". Có thể dùng 違（ちが）います thay cho そうじゃ ありません.',
      ex: [['「それは 名刺（めいし）ですか。」「はい、そうです。」', '"Đó là danh thiếp à?" — "Vâng, đúng vậy."']] },
    { n: 'S1 か、S2 か', d: 'Câu hỏi lựa chọn giữa hai khả năng. Không trả lời bằng はい／いいえ mà nói thẳng đáp án.',
      ex: [['「これは 9ですか、7ですか。」「9です。」', '"Đây là số 9 hay số 7?" — "Số 9."']] },
    { n: 'N1 の N2 (nội dung, sở hữu)', d: 'の chỉ nội dung (sách về ô tô) hoặc sở hữu (ô của tôi). Khi đã rõ, có thể lược N2: 私（わたし）のです = (cái) của tôi.',
      ex: [['これは 車（くるま）の 雑誌（ざっし）です。', 'Đây là tạp chí về ô tô.'], ['その 傘（かさ）は 私（わたし）のです。', 'Cái ô đó là của tôi.']] },
    { n: 'そうですか', d: '"Vậy à": tiếp nhận thông tin mới, xuống giọng ở cuối.', ex: [] }
  ],
  k: { t: 'Chào hàng xóm mới', s: [['ナム', 'Nam'], ['田中', 'Tanaka (hàng xóm)']],
    lines: [
      ['田中', 'はい。どなたですか。', 'Vâng. Ai đấy ạ?'],
      ['ナム', '隣（となり）の ナムです。これから お世話（せわ）に なります。', 'Tôi là Nam ở phòng bên cạnh. Từ nay mong được anh giúp đỡ.'],
      ['田中', 'あ、田中（たなか）です。よろしく お願（ねが）いします。', 'À, tôi là Tanaka. Rất mong được giúp đỡ.'],
      ['ナム', 'あのう、これ、ほんの 気持（きも）ちです。どうぞ。', 'À… cái này, chút lòng thành thôi ạ. Xin mời.'],
      ['田中', 'どうも ありがとう ございます。これは 何（なん）ですか。', 'Cảm ơn anh nhiều. Đây là gì vậy?'],
      ['ナム', 'コーヒーです。ベトナムの コーヒーです。', 'Là cà phê. Cà phê Việt Nam.'],
      ['田中', 'そうですか。どうも ありがとう ございます。', 'Vậy à. Cảm ơn anh nhiều.']
    ],
    n: ['Ở Nhật, khi chuyển đến nhà mới, người ta thường mang món quà nhỏ sang chào hàng xóm.', 'ほんの 気持（きも）ちです = "chút lòng thành", câu khiêm tốn khi tặng quà.', 'これから お世話（せわ）に なります: câu chào khi bắt đầu một mối quan hệ lâu dài (hàng xóm, đồng nghiệp mới).', 'ベトナムの コーヒー: の chỉ xuất xứ / thuộc về.'] } },

{ l: 3, t: 'Mua sắm, hỏi chỗ',
  p: [
    { n: 'ここ／そこ／あそこ', d: 'Chỉ nơi chốn: chỗ này / chỗ đó / chỗ kia. Hỏi: どこ.',
      ex: [['ここは 食堂（しょくどう）です。', 'Đây là nhà ăn.']] },
    { n: 'N は (nơi chốn) です', d: 'Nói vị trí của người, vật, địa điểm.',
      ex: [['トイレは あそこです。', 'Nhà vệ sinh ở đằng kia.'], ['電話（でんわ）は 2階（にかい）です。', 'Điện thoại ở tầng 2.']] },
    { n: 'こちら／そちら／あちら／どちら', d: 'Cách nói lịch sự của ここ／そこ／あそこ／どこ; cũng dùng để chỉ hướng. どちら còn dùng để hỏi lịch sự tên công ty, đất nước.',
      ex: [['エレベーターは あちらです。', 'Thang máy ở phía kia.'], ['お国（くに）は どちらですか。', 'Anh/chị đến từ nước nào?']] },
    { n: 'N1 の N2 (xuất xứ, hãng)', d: 'N1 là nước hoặc công ty sản xuất ra N2. Hỏi: どこの N2 ですか.',
      ex: [['「これは どこの 時計（とけい）ですか。」「日本（にほん）の 時計（とけい）です。」', '"Đây là đồng hồ của nước nào?" — "Đồng hồ Nhật."']] },
    { n: 'いくらですか・N を ください', d: 'Hỏi giá: いくらですか. Mua: N を ください (cho tôi N).',
      ex: [['「これは いくらですか。」「3,000円（さんぜんえん）です。」', '"Cái này bao nhiêu tiền?" — "3.000 yên."'], ['じゃ、これを ください。', 'Vậy cho tôi cái này.']] }
  ],
  k: { t: 'Mua giày ở trung tâm thương mại', s: [['ナム', 'Nam'], ['店員', 'Nhân viên']],
    lines: [
      ['ナム', 'すみません。靴（くつ）売（う）り場（ば）は どこですか。', 'Xin lỗi, quầy giày ở đâu ạ?'],
      ['店員', '3階（さんがい）です。', 'Ở tầng 3 ạ.'],
      ['ナム', 'すみません、その 靴（くつ）を 見（み）せて ください。', 'Xin lỗi, cho tôi xem đôi giày đó.'],
      ['店員', 'はい、どうぞ。', 'Vâng, xin mời.'],
      ['ナム', 'これは どこの 靴（くつ）ですか。', 'Đôi này là giày của nước nào?'],
      ['店員', 'イタリアの 靴（くつ）です。', 'Giày Ý ạ.'],
      ['ナム', 'いくらですか。', 'Bao nhiêu tiền?'],
      ['店員', '18,000円（いちまんはっせんえん）です。', '18.000 yên ạ.'],
      ['ナム', 'じゃ、これを ください。', 'Vậy cho tôi đôi này.']
    ],
    n: ['3階（さんがい） đọc chuẩn là さんがい; cũng có người nói さんかい.', 'すみません dùng để mở lời hỏi, gọi nhân viên, không chỉ để xin lỗi.', 'じゃ = "vậy thì", dùng khi đưa ra quyết định.', '見（み）せて ください: câu cố định "cho tôi xem" khi mua hàng; mẫu Vて ください học kỹ ở bài 14.', 'Giá tiền trong hội thoại chỉ là ví dụ.'] } },

{ l: 4, t: 'Thời gian, giờ làm việc',
  p: [
    { n: '今（いま） ～時（じ）～分（ふん）です', d: 'Nói giờ. Chú ý cách đọc: 4時（よじ）, 7時（しちじ）, 9時（くじ）; 分（ふん） đọc ふん hoặc ぷん (1分（いっぷん） いっぷん, 5分（ごふん） ごふん, 10分（じゅっぷん） じゅっぷん); rưỡi: 半（はん）.',
      ex: [['「今（いま） 何時（なんじ）ですか。」「9時半（くじはん）です。」', '"Bây giờ là mấy giờ?" — "9 giờ rưỡi."']] },
    { n: 'Vます／Vません／Vました／Vませんでした', d: 'Bốn dạng lịch sự của động từ: hiện tại/tương lai, phủ định, quá khứ, quá khứ phủ định.',
      ex: [['毎朝（まいあさ） 6時（ろくじ）に 起（お）きます。', 'Sáng nào tôi cũng dậy lúc 6 giờ.'], ['昨日（きのう） 勉強（べんきょう）しませんでした。', 'Hôm qua tôi đã không học.']] },
    { n: 'N (thời điểm) に V', d: 'に đứng sau mốc thời gian có số (giờ, ngày, tháng). Không dùng に với 今日（きょう）, 明日（あした）, 毎朝（まいあさ）, 来週（らいしゅう）… Với thứ trong tuần, に có thể dùng hoặc lược: 日曜日（にちようび）［に］.',
      ex: [['7時（しちじ）に 起（お）きます。', 'Tôi dậy lúc 7 giờ.'], ['明日（あした） 働（はたら）きます。', 'Ngày mai tôi đi làm. (không có に)']] },
    { n: 'N1 から N2 まで', d: '"Từ N1 đến N2" (thời gian, nơi chốn). Có thể dùng riêng から hoặc まで.',
      ex: [['9時（くじ）から 5時（ごじ）まで 働（はたら）きます。', 'Tôi làm việc từ 9 giờ đến 5 giờ.'], ['銀行（ぎんこう）は 何時（なんじ）から 何時（なんじ）までですか。', 'Ngân hàng mở từ mấy giờ đến mấy giờ?']] },
    { n: 'N1 と N2 (và)', d: 'と nối hai danh từ: "N1 và N2".',
      ex: [['銀行（ぎんこう）の 休（やす）みは 土曜日（どようび）と 日曜日（にちようび）です。', 'Ngân hàng nghỉ thứ Bảy và Chủ Nhật.']] },
    { n: 'S ね', d: 'ね cuối câu thể hiện sự đồng cảm hoặc xác nhận, như "nhỉ".',
      ex: [['大変（たいへん）ですね。', 'Vất vả nhỉ.']] }
  ],
  k: { t: 'Hỏi về giờ giấc', s: [['田中', 'Tanaka'], ['ナム', 'Nam']],
    lines: [
      ['田中', 'ナムさん、毎朝（まいあさ） 何時（なんじ）に 起（お）きますか。', 'Anh Nam, sáng nào anh cũng dậy lúc mấy giờ?'],
      ['ナム', '6時（ろくじ）に 起（お）きます。会社（かいしゃ）は 8時（はちじ）からです。', 'Tôi dậy lúc 6 giờ. Công ty bắt đầu từ 8 giờ.'],
      ['田中', '何時（なんじ）まで 働（はたら）きますか。', 'Anh làm việc đến mấy giờ?'],
      ['ナム', '6時（ろくじ）までです。土曜日（どようび）も 働（はたら）きます。', 'Đến 6 giờ. Thứ Bảy tôi cũng làm.'],
      ['田中', 'そうですか。大変（たいへん）ですね。', 'Vậy à. Vất vả nhỉ.']
    ],
    n: ['6時（ろくじ）, 8時（はちじ）: đọc giờ theo số đếm thường, chỉ 4, 7, 9 là đặc biệt.', '何時（なんじ）に: hỏi mốc giờ cụ thể nên có に.', '土曜日（どようび）も: も thay cho は, nghĩa "thứ Bảy cũng…".', 'Câu 大変（たいへん）ですね rất hay dùng để thể hiện đồng cảm.'] } },

{ l: 5, t: 'Đi lại, đi tàu',
  p: [
    { n: 'N (nơi) へ 行（い）きます／来（き）ます／帰（かえ）ります', d: 'へ (đọc "e") chỉ hướng đến. Cũng có thể dùng に.',
      ex: [['来週（らいしゅう） 大阪（おおさか）へ 行（い）きます。', 'Tuần sau tôi đi Osaka.']] },
    { n: 'どこ［へ］も 行（い）きません', d: 'Từ để hỏi + も + phủ định = phủ định hoàn toàn: "không đi đâu cả".',
      ex: [['「日曜日（にちようび） どこへ 行（い）きましたか。」「どこも 行（い）きませんでした。」', '"Chủ Nhật anh đã đi đâu?" — "Tôi không đi đâu cả."']] },
    { n: 'N (phương tiện) で', d: 'で chỉ phương tiện đi lại. Đi bộ nói 歩（ある）いて (không dùng で).',
      ex: [['電車（でんしゃ）で 会社（かいしゃ）へ 行（い）きます。', 'Tôi đi làm bằng tàu điện.'], ['駅（えき）から 歩（ある）いて 帰（かえ）りました。', 'Tôi đã đi bộ từ ga về.']] },
    { n: 'N (người) と V', d: '"Cùng với ai". Một mình: 一人（ひとり）で.',
      ex: [['友達（ともだち）と 日本（にほん）へ 来（き）ました。', 'Tôi đến Nhật cùng bạn.'], ['一人（ひとり）で 行（い）きます。', 'Tôi đi một mình.']] },
    { n: 'いつ', d: '"Khi nào". Sau いつ không dùng に.',
      ex: [['いつ 日本（にほん）へ 来（き）ましたか。', 'Anh đến Nhật khi nào?'], ['「お誕生日（たんじょうび）は いつですか。」「4月（しがつ）8日（ようか）です。」', '"Sinh nhật anh là khi nào?" — "Ngày 8 tháng 4."']] },
    { n: 'S よ', d: 'よ cuối câu: báo cho người nghe điều họ chưa biết, như "đấy".',
      ex: [['この 電車（でんしゃ）は 大阪（おおさか）へ 行（い）きませんよ。', 'Tàu này không đi Osaka đâu đấy.']] }
  ],
  k: { t: 'Hỏi tàu ở nhà ga', s: [['ナム', 'Nam'], ['駅員', 'Nhân viên ga']],
    lines: [
      ['ナム', 'すみません。大阪（おおさか）まで いくらですか。', 'Xin lỗi, đi Osaka bao nhiêu tiền ạ?'],
      ['駅員', '560円（ごひゃくろくじゅうえん）です。', '560 yên ạ.'],
      ['ナム', '大阪（おおさか）は 何番線（なんばんせん）ですか。', 'Tàu đi Osaka ở đường ray số mấy?'],
      ['駅員', '5番線（ごばんせん）です。', 'Đường ray số 5.'],
      ['ナム', 'あの 電車（でんしゃ）は 大阪（おおさか）へ 行（い）きますか。', 'Chuyến tàu kia có đi Osaka không?'],
      ['駅員', 'いいえ、行（い）きません。次（つぎ）の 電車（でんしゃ）ですよ。', 'Không, không đi đâu. Là chuyến tiếp theo đấy.'],
      ['ナム', 'そうですか。どうも ありがとう ございました。', 'Vậy à. Cảm ơn anh nhiều.'],
      ['駅員', 'どういたしまして。', 'Không có gì.']
    ],
    n: ['～まで いくらですか: hỏi giá vé đến một ga.', '何番線（なんばんせん）: hỏi số đường ray (sân ga).', 'よ ở câu của nhân viên: báo thông tin mà khách chưa biết.', 'Giá vé trong hội thoại chỉ là ví dụ.'] } },

{ l: 6, t: 'Rủ rê, nhận lời và từ chối',
  p: [
    { n: 'N を V', d: 'を (đọc "o") đánh dấu tân ngữ trực tiếp của động từ.',
      ex: [['毎朝（まいあさ） パンを 食（た）べます。', 'Sáng nào tôi cũng ăn bánh mì.']] },
    { n: 'N を します', d: 'します đi với nhiều danh từ: chơi thể thao, làm bài tập, tổ chức tiệc…',
      ex: [['週末（しゅうまつ）、テニスを します。', 'Cuối tuần tôi chơi tennis.']] },
    { n: '何（なに）を しますか', d: 'Hỏi làm gì. Khuynh hướng chung: đọc なに trước を, が, に…; đọc なん trước です, の và trước âm d/t/n. Có ngoại lệ, nên học theo cụm: 何（なん）ですか, 何（なに）を, 何（なに）に 使（つか）いますか.',
      ex: [['日曜日（にちようび） 何（なに）を しますか。', 'Chủ Nhật anh làm gì?'], ['これは 何（なに）に 使（つか）いますか。', 'Cái này dùng để làm gì?']] },
    { n: 'N (nơi) で V', d: 'で chỉ nơi diễn ra hành động.',
      ex: [['駅（えき）で 新聞（しんぶん）を 買（か）います。', 'Tôi mua báo ở ga.']] },
    { n: 'Vませんか', d: 'Rủ người khác lịch sự, tôn trọng ý họ: "cùng ~ không?".',
      ex: [['いっしょに 京都（きょうと）へ 行（い）きませんか。', 'Cùng đi Kyoto không?']] },
    { n: 'Vましょう', d: '"Cùng ~ nào": chủ động đề nghị, hoặc đáp lại lời rủ.',
      ex: [['「いっしょに 行（い）きませんか。」「ええ、行（い）きましょう。」', '"Cùng đi không?" — "Ừ, đi thôi."']] }
  ],
  k: { t: 'Rủ đi ăn trưa và đi uống buổi tối', s: [['田中', 'Tanaka'], ['ナム', 'Nam']],
    lines: [
      ['田中', 'ナムさん、いっしょに 昼（ひる）ご飯（はん）を 食（た）べませんか。', 'Anh Nam, cùng ăn trưa không?'],
      ['ナム', 'いいですね。どこで 食（た）べますか。', 'Được đấy. Ăn ở đâu?'],
      ['田中', '駅（えき）の 店（みせ）で 食（た）べましょう。', 'Ăn ở quán ở ga đi.'],
      ['ナム', 'ええ、行（い）きましょう。', 'Ừ, đi thôi.'],
      ['田中', 'それから、今晩（こんばん） いっしょに お酒（さけ）を 飲（の）みませんか。', 'Còn nữa, tối nay cùng uống rượu không?'],
      ['ナム', '今晩（こんばん）ですか。うーん、今晩（こんばん）は ちょっと…。', 'Tối nay à? Ừm… tối nay thì hơi…'],
      ['田中', 'そうですか。じゃ、また 今度（こんど）。', 'Vậy à. Thế để lần sau nhé.']
    ],
    n: ['いいですね = "được đấy", câu nhận lời tự nhiên nhất.', 'Từ chối kiểu Nhật: lặp lại câu hỏi (今晩（こんばん）ですか), ngập ngừng (うーん), rồi bỏ lửng với ちょっと…', 'じゃ、また 今度（こんど） = "vậy để lần sau", giúp kết thúc nhẹ nhàng sau khi bị từ chối.', '～ませんか lịch sự hơn ～ましょう khi rủ người chưa thân.'] } },

{ l: 7, t: 'Cho nhận, đến chơi nhà',
  p: [
    { n: 'N (dụng cụ, ngôn ngữ) で V', d: 'で chỉ công cụ, phương tiện để làm việc gì, kể cả ngôn ngữ.',
      ex: [['箸（はし）で 食（た）べます。', 'Tôi ăn bằng đũa.'], ['日本語（にほんご）で レポートを 書（か）きます。', 'Tôi viết báo cáo bằng tiếng Nhật.']] },
    { n: '「từ」は ～語（ご）で 何（なん）ですか', d: 'Hỏi một từ, một câu nói bằng ngôn ngữ khác thế nào.',
      ex: [['「『Cảm ơn』は 日本語（にほんご）で 何（なん）ですか。」「『ありがとう』です。」', '"Cảm ơn" tiếng Nhật là gì? — Là "ありがとう".']] },
    { n: 'N (người) に あげます／貸（か）します／教（おし）えます', d: 'に chỉ người nhận hành động cho đi.',
      ex: [['友達（ともだち）に 花（はな）を あげました。', 'Tôi đã tặng hoa cho bạn.']] },
    { n: 'N (người) に／から もらいます／借（か）ります／習（なら）います', d: 'Nhận từ ai: dùng に hoặc から.',
      ex: [['田中（たなか）さんに 本（ほん）を 借（か）りました。', 'Tôi đã mượn sách của anh Tanaka.'], ['父（ちち）から 時計（とけい）を もらいました。', 'Tôi được bố tặng đồng hồ.']] },
    { n: 'もう Vました／まだです', d: '"Đã ~ rồi". Trả lời phủ định: いいえ、まだです (chưa), không dùng ～ませんでした.',
      ex: [['「もう 昼（ひる）ご飯（はん）を 食（た）べましたか。」「いいえ、まだです。」', '"Anh ăn trưa chưa?" — "Chưa."']] }
  ],
  k: { t: 'Đến chơi nhà đồng nghiệp', s: [['田中', 'Tanaka'], ['ナム', 'Nam']],
    lines: [
      ['田中', 'いらっしゃい。どうぞ お上（あ）がり ください。', 'Chào mừng. Mời anh vào nhà.'],
      ['ナム', '失礼（しつれい）します。あのう、これ、ベトナムの お土産（みやげ）です。', 'Tôi xin phép. À… cái này là quà Việt Nam.'],
      ['田中', 'どうも ありがとう ございます。これは 何（なん）ですか。', 'Cảm ơn anh nhiều. Đây là gì vậy?'],
      ['ナム', 'ノンラーです。ベトナムの 帽子（ぼうし）です。', 'Là nón lá. Mũ của Việt Nam.'],
      ['田中', '「ノンラー」は 日本語（にほんご）で 何（なん）ですか。', '"Nón lá" tiếng Nhật gọi là gì nhỉ?'],
      ['ナム', '「笠（かさ）」です。', 'Là "kasa" (nón).'],
      ['田中', 'そうですか。コーヒーは いかがですか。', 'Vậy à. Anh dùng cà phê nhé?'],
      ['ナム', 'ありがとう ございます。いただきます。', 'Cảm ơn anh. Tôi xin phép dùng.']
    ],
    n: ['どうぞ お上（あ）がり ください: mời khách bước lên nhà (người Nhật cởi giày ở lối vào).', '失礼（しつれい）します: nói khi bước vào nhà, vào phòng người khác.', '～は いかがですか: mời lịch sự. Nhận lời: いただきます.', '笠（かさ） là nón đội đầu, đồng âm với 傘（かさ） là cái ô.'] } },

{ l: 8, t: 'Nhận xét, miêu tả',
  p: [
    { n: 'Tính từ な: N は な-adj です', d: 'Phủ định: ～じゃ ありません. Ví dụ: 静（しず）か, きれい, 元気（げんき）, 便利（べんり）.',
      ex: [['この 町（まち）は 静（しず）かです。', 'Thị trấn này yên tĩnh.'], ['この 町（まち）は 静（しず）かじゃ ありません。', 'Thị trấn này không yên tĩnh.']] },
    { n: 'Tính từ い: N は い-adj です', d: 'Phủ định: bỏ い thêm くないです. Đặc biệt: いい → よくないです.',
      ex: [['この 料理（りょうり）は おいしいです。', 'Món này ngon.'], ['この 店（みせ）は 高（たか）くないです。', 'Quán này không đắt.']] },
    { n: 'Tính từ đứng trước danh từ', d: 'な-adj + な + N; い-adj + N (giữ nguyên い).',
      ex: [['ハノイは にぎやかな 町（まち）です。', 'Hà Nội là thành phố náo nhiệt.'], ['大（おお）きい 会社（かいしゃ）ですね。', 'Công ty lớn nhỉ.']] },
    { n: 'とても／あまり ～ない', d: 'Ở trình độ này: とても = rất, dùng trong câu khẳng định; あまり + phủ định = không ~ lắm. 全然（ぜんぜん） cũng luyện với phủ định: 全然（ぜんぜん）～ない.',
      ex: [['とても おいしいです。', 'Rất ngon.'], ['あまり 寒（さむ）くないです。', 'Không lạnh lắm.']] },
    { n: 'N は どうですか／N1 は どんな N2 ですか', d: 'どう: hỏi cảm nhận về N. どんな + N: hỏi tính chất của N.',
      ex: [['日本（にほん）の 生活（せいかつ）は どうですか。', 'Cuộc sống ở Nhật thế nào?'], ['ハノイは どんな 町（まち）ですか。', 'Hà Nội là thành phố như thế nào?']] },
    { n: 'S1 が、S2 (nhưng)', d: 'Nối hai vế trái ngược nhau.',
      ex: [['日本（にほん）の 食（た）べ物（もの）は おいしいですが、高（たか）いです。', 'Đồ ăn Nhật ngon nhưng đắt.']] }
  ],
  k: { t: 'Đồng nghiệp hỏi thăm cuộc sống', s: [['田中', 'Tanaka'], ['ナム', 'Nam']],
    lines: [
      ['田中', 'ナムさん、日本（にほん）の 生活（せいかつ）は どうですか。', 'Anh Nam, cuộc sống ở Nhật thế nào?'],
      ['ナム', 'とても 楽（たの）しいです。', 'Rất vui ạ.'],
      ['田中', '仕事（しごと）は どうですか。', 'Công việc thế nào?'],
      ['ナム', '忙（いそが）しいですが、おもしろいです。', 'Bận nhưng thú vị.'],
      ['田中', 'ハノイは どんな 町（まち）ですか。', 'Hà Nội là thành phố như thế nào?'],
      ['ナム', 'にぎやかな 町（まち）です。食（た）べ物（もの）も おいしいですよ。', 'Là thành phố náo nhiệt. Đồ ăn cũng ngon lắm đấy.'],
      ['田中', 'いいですね。', 'Thích nhỉ.'],
      ['ナム', 'でも、夏（なつ）は とても 暑（あつ）いです。', 'Nhưng mùa hè thì rất nóng.']
    ],
    n: ['どう hỏi cảm nhận chung; どんな + danh từ hỏi tính chất cụ thể.', 'にぎやかな 町（まち）: tính từ な đứng trước danh từ phải có な.', 'でも đứng đầu câu = "nhưng"; が nối hai vế trong cùng một câu.'] } },

{ l: 9, t: 'Sở thích, khả năng, lý do',
  p: [
    { n: 'N が あります／わかります', d: 'Với あります (có) và わかります (hiểu), đối tượng dùng が.',
      ex: [['日本語（にほんご）が わかります。', 'Tôi hiểu tiếng Nhật.'], ['今日（きょう）は 時間（じかん）が ありません。', 'Hôm nay tôi không có thời gian.']] },
    { n: 'N が 好（す）き／嫌（きら）い／上手（じょうず）／下手（へた）です', d: 'Đối tượng của sở thích, khả năng dùng が. 上手（じょうず） dùng để khen người khác, không tự khen mình.',
      ex: [['私（わたし）は 音楽（おんがく）が 好（す）きです。', 'Tôi thích âm nhạc.'], ['田中（たなか）さんは 料理（りょうり）が 上手（じょうず）です。', 'Anh Tanaka nấu ăn giỏi.']] },
    { n: 'どんな N', d: 'Hỏi cụ thể loại nào.',
      ex: [['「どんな スポーツが 好（す）きですか。」「サッカーが 好（す）きです。」', '"Anh thích môn thể thao nào?" — "Tôi thích bóng đá."']] },
    { n: 'よく／だいたい／たくさん／少（すこ）し／あまり／全然（ぜんぜん）', d: 'Phó từ chỉ mức độ, số lượng. Ở trình độ này, あまり và 全然（ぜんぜん） luyện với phủ định.',
      ex: [['英語（えいご）が よく わかります。', 'Tôi hiểu tiếng Anh rõ.'], ['お金（かね）が 全然（ぜんぜん） ありません。', 'Tôi hoàn toàn không có tiền.']] },
    { n: 'S1 から、S2', d: '"Vì S1 nên S2": lý do đứng trước.',
      ex: [['時間（じかん）が ありませんから、新聞（しんぶん）を 読（よ）みません。', 'Vì không có thời gian nên tôi không đọc báo.']] },
    { n: 'どうして', d: '"Tại sao". Trả lời: ～から.',
      ex: [['「どうして 来（き）ませんでしたか。」「用事（ようじ）が ありましたから。」', '"Tại sao anh không đến?" — "Vì tôi có việc bận."']] }
  ],
  k: { t: 'Từ chối lời mời đi karaoke', s: [['田中', 'Tanaka'], ['ナム', 'Nam']],
    lines: [
      ['田中', 'ナムさん、日曜日（にちようび）に いっしょに カラオケに 行（い）きませんか。', 'Anh Nam, Chủ Nhật cùng đi karaoke không?'],
      ['ナム', '日曜日（にちようび）ですか。すみません、日曜日（にちようび）は ちょっと…。', 'Chủ Nhật à? Xin lỗi, Chủ Nhật thì hơi…'],
      ['田中', 'だめですか。', 'Không được à?'],
      ['ナム', 'ええ、友達（ともだち）と 約束（やくそく）が ありますから。', 'Vâng, vì tôi có hẹn với bạn.'],
      ['田中', 'そうですか。残念（ざんねん）ですね。', 'Vậy à. Tiếc nhỉ.'],
      ['田中', 'ナムさんは どんな 歌（うた）が 好（す）きですか。', 'Anh Nam thích bài hát kiểu nào?'],
      ['ナム', '日本（にほん）の 歌（うた）が 好（す）きです。でも、あまり 上手（じょうず）じゃ ありません。', 'Tôi thích bài hát Nhật. Nhưng tôi hát không giỏi lắm.'],
      ['ナム', 'また 今度（こんど） お願（ねが）いします。', 'Lần sau anh lại rủ tôi nhé.']
    ],
    n: ['～から đặt cuối câu trả lời để nêu lý do, nghe mềm hơn nói thẳng.', '残念（ざんねん）ですね: câu đáp khi người kia không đi được.', 'Khi tự nói về mình, dùng あまり 上手（じょうず）じゃ ありません, không tự khen 上手（じょうず）.', 'また 今度（こんど） お願（ねが）いします: giữ quan hệ sau khi từ chối.'] } },

{ l: 10, t: 'Vị trí, tìm đồ',
  p: [
    { n: 'N が あります／います', d: 'あります: đồ vật, cây cối (không tự chuyển động). います: người, động vật.',
      ex: [['あそこに 自動販売機（じどうはんばいき）が あります。', 'Ở kia có máy bán hàng tự động.'], ['公園（こうえん）に 子（こ）どもが います。', 'Ở công viên có trẻ con.']] },
    { n: '(nơi) に N が あります／います', d: 'Nói ở đâu có cái gì. Nơi chốn + に.',
      ex: [['駅（えき）の 前（まえ）に 銀行（ぎんこう）が あります。', 'Trước ga có ngân hàng.']] },
    { n: 'N は (nơi) に あります／います', d: 'Khi N đã được nhắc tới (chủ đề), hỏi/nói nó ở đâu. Có thể nói gọn: N は (nơi) です.',
      ex: [['田中（たなか）さんは 会議室（かいぎしつ）に います。', 'Anh Tanaka đang ở phòng họp.'], ['「郵便局（ゆうびんきょく）は どこに ありますか。」「駅（えき）の 隣（となり）に あります。」', '"Bưu điện ở đâu?" — "Ở cạnh ga."']] },
    { n: 'N1 の 上（うえ）／下（した）／前（まえ）／後（うし）ろ／中（なか）／隣（となり）／近（ちか）く', d: 'Chỉ vị trí tương đối so với N1.',
      ex: [['机（つくえ）の 上（うえ）に 写真（しゃしん）が あります。', 'Trên bàn có tấm ảnh.']] },
    { n: 'N1 や N2［など］', d: 'Liệt kê vài thứ tiêu biểu, không đầy đủ (khác と: liệt kê đủ).',
      ex: [['箱（はこ）の 中（なか）に 手紙（てがみ）や 写真（しゃしん）が あります。', 'Trong hộp có thư, ảnh…']] }
  ],
  k: { t: 'Hỏi đồ ở cửa hàng tiện lợi', s: [['ナム', 'Nam'], ['店員', 'Nhân viên']],
    lines: [
      ['ナム', 'すみません。この 近（ちか）くに 郵便局（ゆうびんきょく）が ありますか。', 'Xin lỗi, gần đây có bưu điện không ạ?'],
      ['店員', 'ええ、あります。あの ビルの 隣（となり）です。', 'Có ạ. Ở cạnh tòa nhà kia.'],
      ['ナム', 'どうも。あのう、電池（でんち）は ありますか。', 'Cảm ơn. À… ở đây có pin không?'],
      ['店員', 'はい。あそこの 棚（たな）の いちばん 下（した）に あります。', 'Có ạ. Ở tầng dưới cùng của cái kệ đằng kia.'],
      ['ナム', 'ありがとう ございます。', 'Cảm ơn chị.']
    ],
    n: ['Câu hỏi đầu dùng が vì "bưu điện" là thông tin mới; câu sau 電池（でんち）は dùng は vì đang đổi chủ đề sang món mình cần.', 'N は ありますか ở cửa hàng = "có bán N không?".', 'いちばん 下（した） = dưới cùng.'] } },

{ l: 11, t: 'Đếm, thời lượng, bưu điện',
  p: [
    { n: 'Cách đếm', d: '～つ: đồ vật nói chung, từ 1 đến 9 (ひとつ, ふたつ, みっつ… ここのつ); 10 là 十（とお）, không có つ; ～人（にん）: người (1 người ひとり, 2 người ふたり); ～台（だい）: máy, xe; ～枚（まい）: vật mỏng; ～回（かい）: số lần.',
      ex: [['りんごを 四（よっ）つ 買（か）いました。', 'Tôi đã mua 4 quả táo.'], ['会社（かいしゃ）に 外国人（がいこくじん）が 二人（ふたり） います。', 'Ở công ty có 2 người nước ngoài.']] },
    { n: 'Vị trí của lượng từ', d: 'Mẫu thường gặp: N を／が + số lượng + V, lượng từ không cần trợ từ. Cũng có cách nói số lượng + の + N: 3枚（さんまい）の 切手（きって）.',
      ex: [['切手（きって）を 3枚（さんまい） ください。', 'Cho tôi 3 con tem.']] },
    { n: 'いくつ／何（なん）+ lượng từ', d: 'Hỏi số lượng: いくつ (đồ vật), 何人（なんにん）, 何枚（なんまい）, 何台（なんだい）…',
      ex: [['「卵（たまご）は いくつ ありますか。」「六（むっ）つ あります。」', '"Có mấy quả trứng?" — "Có 6 quả."']] },
    { n: 'Khoảng thời gian・どのくらい・ぐらい', d: '～時間（じかん）, ～日（にち）, ～週間（しゅうかん）, ～か月（げつ）, ～年（ねん）. Hỏi: どのくらい; ước chừng: ぐらい. Tần suất: khoảng thời gian + に + số lần.',
      ex: [['「会社（かいしゃ）まで どのくらい かかりますか。」「30分（さんじゅっぷん）ぐらい かかります。」', '"Đến công ty mất bao lâu?" — "Mất khoảng 30 phút."'], ['1週間（いっしゅうかん）に 2回（にかい） 日本語（にほんご）を 勉強（べんきょう）します。', 'Mỗi tuần tôi học tiếng Nhật 2 lần.']] },
    { n: 'Lượng từ／N だけ', d: '"Chỉ".',
      ex: [['休（やす）みは 日曜日（にちようび）だけです。', 'Chỉ được nghỉ Chủ Nhật.']] }
  ],
  k: { t: 'Gửi đồ về Việt Nam ở bưu điện', s: [['ナム', 'Nam'], ['局員', 'Nhân viên bưu điện']],
    lines: [
      ['ナム', 'これ、ベトナムまで お願（ねが）いします。', 'Nhờ chị gửi cái này về Việt Nam.'],
      ['局員', '航空便（こうくうびん）ですか、船便（ふなびん）ですか。', 'Gửi đường hàng không hay đường biển ạ?'],
      ['ナム', '航空便（こうくうびん）は いくらですか。', 'Đường hàng không bao nhiêu tiền?'],
      ['局員', '2,500円（にせんごひゃくえん）です。', '2.500 yên ạ.'],
      ['ナム', '船便（ふなびん）は？', 'Còn đường biển?'],
      ['局員', '800円（はっぴゃくえん）です。', '800 yên ạ.'],
      ['ナム', 'どのくらい かかりますか。', 'Mất bao lâu ạ?'],
      ['局員', '航空便（こうくうびん）で 1週間（いっしゅうかん）、船便（ふなびん）で 2か月（にかげつ）ぐらいです。', 'Hàng không khoảng 1 tuần, đường biển khoảng 2 tháng.'],
      ['ナム', 'じゃ、航空便（こうくうびん）で お願（ねが）いします。', 'Vậy cho tôi gửi đường hàng không.']
    ],
    n: ['A ですか、B ですか: câu hỏi lựa chọn (bài 2).', 'N は？ với giọng lên = "còn N thì sao?", cách hỏi ngắn tự nhiên.', '1週間（いっしゅうかん） đọc là いっしゅうかん; 2か月（にかげつ） đọc là にかげつ.', 'Giá và thời gian gửi chỉ là ví dụ.'] } },

{ l: 12, t: 'So sánh, kể chuyện đã qua',
  p: [
    { n: 'Quá khứ của danh từ, tính từ な', d: 'でした (khẳng định) / じゃ ありませんでした (phủ định).',
      ex: [['昨日（きのう）は 雨（あめ）でした。', 'Hôm qua trời mưa.'], ['試験（しけん）は 簡単（かんたん）じゃ ありませんでした。', 'Bài thi không đơn giản.']] },
    { n: 'Quá khứ của tính từ い', d: 'Bỏ い thêm かったです; phủ định: くなかったです. Đặc biệt: いい → よかったです.',
      ex: [['パーティーは 楽（たの）しかったです。', 'Bữa tiệc vui lắm.'], ['天気（てんき）は よくなかったです。', 'Thời tiết không tốt.']] },
    { n: 'N1 は N2 より adj です', d: '"N1 ~ hơn N2".',
      ex: [['ハノイの 夏（なつ）は 東京（とうきょう）の 夏（なつ）より 暑（あつ）いです。', 'Mùa hè ở Hà Nội nóng hơn mùa hè ở Tokyo.']] },
    { n: 'N1 と N2 と どちらが adj ですか', d: 'Hỏi chọn 1 trong 2. Trả lời: N の ほうが adj です; cả hai: どちらも.',
      ex: [['「コーヒーと 紅茶（こうちゃ）と どちらが 好（す）きですか。」「コーヒーの ほうが 好（す）きです。」', '"Anh thích cà phê hay trà hơn?" — "Tôi thích cà phê hơn."']] },
    { n: 'N1［の 中（なか）］で 何（なに）／どこ／だれ／いつ が いちばん adj ですか', d: 'Hỏi cái "nhất" trong một nhóm, phạm vi.',
      ex: [['「日本料理（にほんりょうり）で 何（なに）が いちばん おいしいですか。」「すしが いちばん おいしいです。」', '"Trong các món Nhật, món nào ngon nhất?" — "Sushi ngon nhất."']] }
  ],
  k: { t: 'Kể về chuyến đi Kyoto', s: [['田中', 'Tanaka'], ['ナム', 'Nam']],
    lines: [
      ['田中', 'ナムさん、京都（きょうと）は どうでしたか。', 'Anh Nam, Kyoto thế nào?'],
      ['ナム', 'とても 楽（たの）しかったです。お寺（てら）が きれいでした。', 'Vui lắm ạ. Chùa chiền rất đẹp.'],
      ['田中', '天気（てんき）は よかったですか。', 'Thời tiết có tốt không?'],
      ['ナム', 'ええ。でも、寒（さむ）かったです。ハノイより ずっと 寒（さむ）かったです。', 'Có. Nhưng lạnh lắm. Lạnh hơn Hà Nội nhiều.'],
      ['田中', '京都（きょうと）と 大阪（おおさか）と どちらが よかったですか。', 'Kyoto với Osaka, nơi nào hay hơn?'],
      ['ナム', '京都（きょうと）の ほうが よかったです。', 'Kyoto hay hơn ạ.'],
      ['田中', '何（なに）が いちばん おいしかったですか。', 'Món gì ngon nhất?'],
      ['ナム', '湯豆腐（ゆどうふ）が いちばん おいしかったです。', 'Đậu phụ hầm ngon nhất ạ.']
    ],
    n: ['どうでしたか: hỏi cảm nhận về việc đã qua (quá khứ của どうですか).', 'よかった là quá khứ của いい (không nói いかった).', 'ずっと + so sánh = "hơn nhiều".', '湯豆腐（ゆどうふ）: đậu phụ nấu trong nồi nước dùng, món đặc trưng của Kyoto.'] } },

{ l: 13, t: 'Mong muốn, đi ăn ở quán',
  p: [
    { n: 'N が 欲（ほ）しいです', d: '"Muốn có N". Chỉ nói mong muốn của mình hoặc hỏi người ngang hàng; không hỏi người trên ～が 欲（ほ）しいですか.',
      ex: [['新（あたら）しい 車（くるま）が 欲（ほ）しいです。', 'Tôi muốn có xe mới.']] },
    { n: 'V(bỏ ます) + たいです', d: '"Muốn làm". Tân ngữ có thể dùng を hoặc が. Phủ định: ～たくないです.',
      ex: [['沖縄（おきなわ）へ 行（い）きたいです。', 'Tôi muốn đi Okinawa.'], ['何（なに）を 食（た）べたいですか。', 'Anh muốn ăn gì?']] },
    { n: 'N (nơi) へ V(bỏ ます)／N に 行（い）きます', d: 'Đi đâu để làm gì. Trước に là động từ bỏ ます hoặc danh từ chỉ hoạt động.',
      ex: [['デパートへ 買（か）い物（もの）に 行（い）きます。', 'Tôi đến trung tâm thương mại để mua sắm.'], ['空港（くうこう）へ 友達（ともだち）を 迎（むか）えに 行（い）きます。', 'Tôi ra sân bay đón bạn.']] },
    { n: 'どこか／何（なに）か', d: '"Đâu đó / cái gì đó". Trợ từ へ, を sau chúng có thể lược.',
      ex: [['冬休（ふゆやす）みは どこか［へ］ 行（い）きましたか。', 'Nghỉ đông anh có đi đâu không?'], ['何（なに）か 飲（の）みたいです。', 'Tôi muốn uống gì đó.']] },
    { n: 'ご～ (kính trọng)', d: 'Thêm ご trước một số danh từ để tỏ lịch sự với người nghe: ご注文（ちゅうもん）, ご家族（かぞく）.',
      ex: [['ご注文（ちゅうもん）は？', 'Quý khách gọi món gì ạ?']] }
  ],
  k: { t: 'Đi ăn trưa ở quán', s: [['田中', 'Tanaka'], ['ナム', 'Nam'], ['店員', 'Nhân viên']],
    lines: [
      ['田中', 'お腹（なか）が すきましたね。何（なに）か 食（た）べに 行（い）きませんか。', 'Đói bụng rồi nhỉ. Đi ăn gì đó không?'],
      ['ナム', 'ええ、そう しましょう。私（わたし）は 牛丼（ぎゅうどん）が 食（た）べたいです。', 'Ừ, đi thôi. Tôi muốn ăn cơm bò.'],
      ['店員', 'いらっしゃいませ。ご注文（ちゅうもん）は？', 'Xin chào quý khách. Quý khách gọi gì ạ?'],
      ['ナム', '牛丼（ぎゅうどん）を ください。', 'Cho tôi cơm bò.'],
      ['田中', '私（わたし）は てんぷら定食（ていしょく）を お願（ねが）いします。', 'Tôi lấy suất cơm tempura.'],
      ['店員', 'かしこまりました。少々（しょうしょう） お待（ま）ち ください。', 'Vâng ạ. Xin quý khách chờ một chút.'],
      ['田中', 'すみません、別々（べつべつ）に お願（ねが）いします。', 'Xin lỗi, cho chúng tôi trả riêng.']
    ],
    n: ['食（た）べに 行（い）く: động từ bỏ ます + に + 行（い）く = đi để ăn.', 'Trong câu khẳng định, ～たいです dùng để nói mong muốn của chính mình. Có thể hỏi người đối diện (何（なに）を 食（た）べたいですか), nhưng với người trên nên hỏi gián tiếp, lịch sự hơn.', '～を ください và ～を お願（ねが）いします đều dùng để gọi món; お願（ねが）いします lịch sự hơn.', 'Ở Nhật, đồng nghiệp đi ăn thường trả riêng: 別々（べつべつ）に.'] } },
];

LESSONS.push(
{ l: 14, t: 'Nhờ vả, đi taxi',
  p: [
    { n: 'Ba nhóm động từ', d: 'Nhóm I: âm trước ます thuộc hàng i (書（か）きます, 飲（の）みます, 買（か）います). Nhóm II: âm trước ます thuộc hàng e (食（た）べます) và một số hàng i (見（み）ます, 起（お）きます). Nhóm III: します, 来（き）ます.', ex: [] },
    { n: 'Thể て', d: 'Nhóm I: い・ち・り → って (買（か）って, 待（ま）って); み・び・に → んで (飲（の）んで); き → いて (書（か）いて); ぎ → いで (急（いそ）いで); し → して. Ngoại lệ: 行（い）きます → 行（い）って. Nhóm II: bỏ ます thêm て (食（た）べて). Nhóm III: して, 来（き）て.',
      ex: [['書（か）きます → 書（か）いて／飲（の）みます → 飲（の）んで／食（た）べます → 食（た）べて', 'viết / uống / ăn']] },
    { n: 'Vて ください', d: 'Nhờ, yêu cầu, mời một cách lịch sự. Thêm すみませんが ở đầu để mềm hơn.',
      ex: [['すみませんが、この 漢字（かんじ）の 読（よ）み方（かた）を 教（おし）えて ください。', 'Xin lỗi, chỉ giúp tôi cách đọc chữ Hán này.'], ['どうぞ たくさん 食（た）べて ください。', 'Xin mời ăn nhiều vào.']] },
    { n: 'Vて います (đang làm)', d: 'Hành động đang diễn ra.',
      ex: [['田中（たなか）さんは 今（いま） 電話（でんわ）を かけて います。', 'Anh Tanaka đang gọi điện thoại.'], ['雨（あめ）が 降（ふ）って います。', 'Trời đang mưa.']] },
    { n: 'Vましょうか', d: '"Để tôi ~ nhé?": đề nghị giúp. Đáp: ええ、お願（ねが）いします／いいえ、けっこうです.',
      ex: [['「荷物（にもつ）を 持（も）ちましょうか。」「すみません。お願（ねが）いします。」', '"Để tôi xách đồ cho nhé?" — "Ngại quá. Nhờ anh."']] }
  ],
  k: { t: 'Đi taxi về ga', s: [['ナム', 'Nam'], ['運転手', 'Tài xế']],
    lines: [
      ['ナム', '駅（えき）まで お願（ねが）いします。', 'Cho tôi đến ga.'],
      ['運転手', 'はい。', 'Vâng.'],
      ['ナム', 'すみません。あの 信号（しんごう）を 右（みぎ）へ 曲（ま）がって ください。', 'Xin lỗi, rẽ phải ở đèn tín hiệu kia giúp tôi.'],
      ['運転手', '右（みぎ）ですね。', 'Rẽ phải nhỉ.'],
      ['ナム', 'ええ。それから、まっすぐ 行（い）って ください。…あ、ここで 止（と）めて ください。', 'Vâng. Sau đó đi thẳng. … À, dừng ở đây giúp tôi.'],
      ['運転手', '1,500円（せんごひゃくえん）です。', '1.500 yên ạ.'],
      ['ナム', 'これで お願（ねが）いします。', 'Tôi gửi tiền này.'],
      ['運転手', '500円（ごひゃくえん）の お釣（つ）りです。ありがとう ございました。', 'Đây là 500 yên tiền thừa. Cảm ơn quý khách.']
    ],
    n: ['～まで お願（ねが）いします: câu nói đầu tiên khi lên taxi.', '信号（しんごう）を 右（みぎ）へ 曲（ま）がる: を chỉ điểm đi qua, へ chỉ hướng.', 'Thể て: 曲（ま）がります → 曲（ま）がって, 行（い）きます → 行（い）って (ngoại lệ), 止（と）めます → 止（と）めて.', 'これで お願（ねが）いします: đưa tiền và nhờ tính.'] } },

{ l: 15, t: 'Xin phép, nói về gia đình',
  p: [
    { n: 'Vても いいですか', d: 'Xin phép: "tôi ~ có được không?". Đồng ý: ええ、いいですよ／どうぞ. Từ chối mềm: すみません、ちょっと…',
      ex: [['写真（しゃしん）を 撮（と）っても いいですか。', 'Tôi chụp ảnh được không?']] },
    { n: 'Vては いけません', d: 'Cấm đoán: "không được ~". Khi trả lời người trên, nói すみません、ちょっと… thay vì いけません.',
      ex: [['ここで たばこを 吸（す）っては いけません。', 'Không được hút thuốc ở đây.']] },
    { n: 'Vて います (trạng thái kết quả)', d: 'Hành động xảy ra rồi và kết quả vẫn còn: 結婚（けっこん）して います (đã kết hôn), 住（す）んで います (đang sống), 持（も）って います (có).',
      ex: [['姉（あね）は 結婚（けっこん）して います。', 'Chị tôi đã kết hôn.'], ['ハノイに 住（す）んで います。', 'Tôi sống ở Hà Nội.']] },
    { n: 'Vて います (nghề nghiệp, thói quen)', d: 'Nói về công việc, việc làm thường xuyên.',
      ex: [['姉（あね）は 銀行（ぎんこう）で 働（はたら）いて います。', 'Chị tôi làm việc ở ngân hàng.'], ['この 会社（かいしゃ）は 車（くるま）を 作（つく）って います。', 'Công ty này sản xuất ô tô.']] },
    { n: '知（し）って います／知（し）りません', d: '"Biết" là 知（し）って います. Khi trả lời câu hỏi "anh có biết ~ không?", câu phủ định tự nhiên là いいえ、知（し）りません.',
      ex: [['「田中（たなか）さんの 住所（じゅうしょ）を 知（し）って いますか。」「いいえ、知（し）りません。」', '"Anh có biết địa chỉ anh Tanaka không?" — "Không, tôi không biết."']] }
  ],
  k: { t: 'Nói chuyện về gia đình', s: [['田中', 'Tanaka'], ['ナム', 'Nam']],
    lines: [
      ['田中', 'ナムさん、ご家族（かぞく）は どちらに 住（す）んで いますか。', 'Anh Nam, gia đình anh đang sống ở đâu ạ?'],
      ['ナム', 'ハノイに 住（す）んで います。', 'Gia đình tôi sống ở Hà Nội.'],
      ['田中', 'ご兄弟（きょうだい）は？', 'Anh có anh chị em không?'],
      ['ナム', '姉（あね）が 一人（ひとり） います。姉（あね）は 結婚（けっこん）して います。銀行（ぎんこう）で 働（はたら）いて います。', 'Tôi có một chị gái. Chị tôi đã lập gia đình. Chị ấy làm ở ngân hàng.'],
      ['田中', 'そうですか。ナムさんは？', 'Vậy à. Còn anh Nam?'],
      ['ナム', '私（わたし）は 独身（どくしん）です。', 'Tôi còn độc thân.'],
      ['田中', 'ご家族（かぞく）の 写真（しゃしん）を 見（み）ても いいですか。', 'Tôi xem ảnh gia đình anh được không?'],
      ['ナム', 'ええ、どうぞ。', 'Vâng, xin mời.']
    ],
    n: ['ご家族（かぞく）, ご兄弟（きょうだい）: thêm ご khi hỏi về gia đình người khác; nói về nhà mình dùng 家族（かぞく）, 兄弟（きょうだい）.', '結婚（けっこん）して います: trạng thái đã kết hôn (kết quả còn kéo dài), không phải "đang cưới". Ở bài này tách thành hai câu ngắn; cách nối ～て いて、 học ở bài 16.', 'Hỏi tình trạng hôn nhân: 結婚（けっこん）して いますか. どちらに 住（す）んで いますか: hỏi nơi sống, lịch sự hơn どこに.'] } },

{ l: 16, t: 'Nối câu, chỉ cách làm',
  p: [
    { n: 'V1て、［V2て、］V3', d: 'Nối các hành động theo đúng thứ tự xảy ra. Thì của cả câu do động từ cuối quyết định.',
      ex: [['朝（あさ） ジョギングを して、シャワーを 浴（あ）びて、会社（かいしゃ）へ 行（い）きます。', 'Sáng tôi chạy bộ, tắm rồi đi làm.']] },
    { n: 'い-adj (bỏ い) + くて、～／な-adj・N + で、～', d: 'Nối tính từ, danh từ: "và". いい → よくて.',
      ex: [['この 部屋（へや）は 広（ひろ）くて、明（あか）るいです。', 'Căn phòng này rộng và sáng.'], ['田中（たなか）さんは 会社員（かいしゃいん）で、独身（どくしん）です。', 'Anh Tanaka là nhân viên công ty và còn độc thân.']] },
    { n: 'V1て から、V2', d: '"Sau khi làm V1 thì V2": nhấn mạnh V1 phải xong trước.',
      ex: [['仕事（しごと）が 終（お）わって から、泳（およ）ぎに 行（い）きます。', 'Xong việc rồi tôi đi bơi.']] },
    { n: 'N1 は N2 が adj', d: 'N1 là chủ đề, N2 là bộ phận/đặc điểm của N1.',
      ex: [['田中（たなか）さんは 背（せ）が 高（たか）いです。', 'Anh Tanaka cao.'], ['大阪（おおさか）は 食（た）べ物（もの）が おいしいです。', 'Osaka đồ ăn ngon.']] },
    { n: 'どうやって・どの N', d: 'どうやって: hỏi cách thức. どの + N: hỏi "cái nào" trong 3 thứ trở lên.',
      ex: [['「会社（かいしゃ）まで どうやって 行（い）きますか。」「駅（えき）から バスに 乗（の）って、会社（かいしゃ）の 前（まえ）で 降（お）ります。」', '"Anh đến công ty bằng cách nào?" — "Từ ga tôi lên xe buýt rồi xuống ở trước công ty."']] }
  ],
  k: { t: 'Hỏi cách rút tiền ở máy ATM', s: [['ナム', 'Nam'], ['銀行員', 'Nhân viên ngân hàng']],
    lines: [
      ['ナム', 'すみません、ちょっと 使（つか）い方（かた）を 教（おし）えて ください。', 'Xin lỗi, chỉ giúp tôi cách dùng với.'],
      ['銀行員', 'お引（ひ）き出（だ）しですか。', 'Anh rút tiền phải không ạ?'],
      ['ナム', 'ええ、そうです。', 'Vâng, đúng vậy.'],
      ['銀行員', 'まず ここに カードを 入（い）れて、暗証番号（あんしょうばんごう）を 押（お）して ください。', 'Đầu tiên cho thẻ vào đây rồi bấm mã PIN.'],
      ['ナム', 'はい。押（お）しました。', 'Vâng. Tôi bấm rồi.'],
      ['銀行員', 'それから、金額（きんがく）を 入力（にゅうりょく）して、この ボタンを 押（お）して ください。', 'Sau đó nhập số tiền, rồi bấm nút này.'],
      ['ナム', 'わかりました。どうも ありがとう ございました。', 'Tôi hiểu rồi. Cảm ơn chị nhiều.']
    ],
    n: ['入（い）れて、押（お）して ください: nối các bước bằng thể て, chỉ động từ cuối mang ください.', 'まず (đầu tiên) → それから (sau đó): từ nối khi hướng dẫn từng bước.', 'お引（ひ）き出（だ）し = rút tiền; 暗証番号（あんしょうばんごう） = mã PIN.'] } },

{ l: 17, t: 'Thể ない, đi khám bệnh',
  p: [
    { n: 'Thể ない', d: 'Nhóm I: âm hàng i → hàng a + ない (書（か）きます → 書（か）かない, 飲（の）みます → 飲（の）まない); riêng い → わない (買（か）います → 買（か）わない). Nhóm II: bỏ ます + ない (食（た）べない). Nhóm III: しない, 来（こ）ない.', ex: [] },
    { n: 'Vないで ください', d: '"Xin đừng ~".',
      ex: [['ここで 写真（しゃしん）を 撮（と）らないで ください。', 'Xin đừng chụp ảnh ở đây.'], ['心配（しんぱい）しないで ください。', 'Đừng lo.']] },
    { n: 'Vなければ なりません', d: '"Phải ~" (nghĩa vụ, bắt buộc).',
      ex: [['薬（くすり）を 飲（の）まなければ なりません。', 'Tôi phải uống thuốc.']] },
    { n: 'Vなくても いいです', d: '"Không ~ cũng được".',
      ex: [['明日（あした） 来（こ）なくても いいです。', 'Mai anh không đến cũng được.']] },
    { n: 'Đưa tân ngữ lên làm chủ đề', d: 'N を V → N は V khi muốn nhấn mạnh N làm chủ đề.',
      ex: [['荷物（にもつ）は ここに 置（お）かないで ください。', 'Hành lý thì đừng để ở đây.']] },
    { n: 'N (thời gian) までに', d: 'Hạn chót: "chậm nhất là ~, muộn nhất vào ~". Khác まで (liên tục cho đến lúc đó).',
      ex: [['金曜日（きんようび）までに 本（ほん）を 返（かえ）さなければ なりません。', 'Tôi phải trả sách chậm nhất vào thứ Sáu.']] }
  ],
  k: { t: 'Đi khám vì bị cảm', s: [['医者', 'Bác sĩ'], ['ナム', 'Nam']],
    lines: [
      ['医者', 'どう しましたか。', 'Anh bị làm sao?'],
      ['ナム', '昨日（きのう）から 喉（のど）が 痛（いた）くて、熱（ねつ）も 少（すこ）し あります。', 'Từ hôm qua tôi đau họng, lại hơi sốt.'],
      ['医者', 'そうですか。ちょっと 口（くち）を 開（あ）けて ください。', 'Vậy à. Anh há miệng ra một chút.'],
      ['医者', '風邪（かぜ）ですね。この 薬（くすり）を 一日（いちにち） 3回（さんかい） 飲（の）んで ください。', 'Bị cảm rồi. Uống thuốc này ngày 3 lần.'],
      ['ナム', 'あのう、明日（あした）も 病院（びょういん）へ 来（こ）なければ なりませんか。', 'À… ngày mai tôi có phải đến bệnh viện nữa không ạ?'],
      ['医者', 'いいえ、明日（あした）は 来（こ）なくても いいですよ。それから、今晩（こんばん）は お風呂（ふろ）に 入（はい）らないで ください。', 'Không, mai không cần đến đâu. Và tối nay đừng tắm bồn nhé.'],
      ['ナム', 'わかりました。どうも ありがとう ございました。', 'Tôi hiểu rồi. Cảm ơn bác sĩ.'],
      ['医者', 'お大事（だいじ）に。', 'Chúc anh mau khỏe.']
    ],
    n: ['どう しましたか: câu bác sĩ hỏi bệnh nhân.', '痛（いた）くて、: tính từ い nối bằng くて (bài 16).', '来（こ）なければ なりませんか → 来（こ）なくても いいです: hỏi có bắt buộc không và cách trả lời "không cần". Việc có phải tái khám hay không là do bác sĩ quyết định.', 'お大事（だいじ）に: câu chúc người ốm, dùng khi chia tay.'] } },

{ l: 18, t: 'Thể từ điển, khả năng, sở thích',
  p: [
    { n: 'Thể từ điển', d: 'Nhóm I: âm hàng i → hàng u (書（か）きます → 書（か）く, 飲（の）みます → 飲（の）む, 買（か）います → 買（か）う). Nhóm II: bỏ ます + る (食（た）べる). Nhóm III: する, 来（く）る.', ex: [] },
    { n: 'N／V(từ điển) こと が できます', d: '"Có thể / biết làm ~" (năng lực), hoặc "có thể ~ (ở đâu đó)" (khả năng do hoàn cảnh).',
      ex: [['ナムさんは 日本語（にほんご）が できます。', 'Anh Nam biết tiếng Nhật.'], ['空港（くうこう）で お金（かね）を 換（か）える ことが できます。', 'Có thể đổi tiền ở sân bay.']] },
    { n: '趣味（しゅみ）は N／V(từ điển) こと です', d: 'Nói sở thích bằng danh từ hoặc động từ + こと.',
      ex: [['私（わたし）の 趣味（しゅみ）は 音楽（おんがく）です。', 'Sở thích của tôi là âm nhạc.'], ['趣味（しゅみ）は 写真（しゃしん）を 撮（と）る ことです。', 'Sở thích của tôi là chụp ảnh.']] },
    { n: 'V1(từ điển)／N の／khoảng thời gian + まえに、V2', d: '"Trước khi V1 / trước N / cách đây ~".',
      ex: [['寝（ね）る まえに、本（ほん）を 読（よ）みます。', 'Trước khi ngủ tôi đọc sách.'], ['会議（かいぎ）の まえに、資料（しりょう）を コピーします。', 'Trước cuộc họp, tôi photo tài liệu.']] },
    { n: 'なかなか + phủ định', d: '"Mãi mà không / khó mà".',
      ex: [['日本（にほん）では なかなか 馬（うま）を 見（み）る ことが できません。', 'Ở Nhật khó mà thấy được ngựa.']] }
  ],
  k: { t: 'Nói về sở thích', s: [['田中', 'Tanaka'], ['ナム', 'Nam']],
    lines: [
      ['田中', 'ナムさんの 趣味（しゅみ）は 何（なん）ですか。', 'Sở thích của anh Nam là gì?'],
      ['ナム', '歌（うた）を 歌（うた）う ことです。日本（にほん）の 歌（うた）も 歌（うた）う ことが できますよ。', 'Là ca hát. Tôi cũng hát được bài hát Nhật đấy.'],
      ['田中', 'すごいですね。今度（こんど） いっしょに カラオケに 行（い）きませんか。', 'Giỏi quá. Lần tới cùng đi karaoke không?'],
      ['ナム', 'いいですね。ぜひ。田中（たなか）さんは ピアノを 弾（ひ）く ことが できますか。', 'Được đấy, nhất định rồi. Anh Tanaka có biết chơi piano không?'],
      ['田中', 'ええ、少（すこ）し。でも、最近（さいきん）は 忙（いそが）しいですから、なかなか 弾（ひ）く ことが できません。', 'Có, một chút. Nhưng dạo này bận nên mãi chẳng chơi được.']
    ],
    n: ['歌（うた）を 歌（うた）う こと: động từ thể từ điển + こと biến thành danh từ "việc hát".', 'ぜひ = "nhất định", nhận lời một cách nhiệt tình.', 'なかなか ～ できません: muốn làm nhưng mãi không làm được.'] } },

{ l: 19, t: 'Thể た, kinh nghiệm, thay đổi',
  p: [
    { n: 'Thể た', d: 'Cách chia giống thể て, chỉ đổi て → た, で → だ: 書（か）いて → 書（か）いた, 飲（の）んで → 飲（の）んだ, 食（た）べて → 食（た）べた, して → した, 来（き）て → 来（き）た.', ex: [] },
    { n: 'Vた ことが あります', d: '"Đã từng ~" (kinh nghiệm). Khác với ～ました (một việc cụ thể đã làm).',
      ex: [['富士山（ふじさん）に 登（のぼ）った ことが あります。', 'Tôi đã từng leo núi Phú Sĩ.'], ['すしを 一度（いちど）も 食（た）べた ことが ありません。', 'Tôi chưa ăn sushi lần nào.']] },
    { n: 'Vたり、Vたり します', d: 'Kể vài hành động tiêu biểu trong nhiều việc, không theo thứ tự.',
      ex: [['日曜日（にちようび）は テニスを したり、映画（えいが）を 見（み）たり します。', 'Chủ Nhật tôi chơi tennis, xem phim…']] },
    { n: 'い-adj (～く)／な-adj・N (～に) なります', d: '"Trở nên, trở thành".',
      ex: [['寒（さむ）く なりました。', 'Trời trở lạnh rồi.'], ['日本語（にほんご）が 上手（じょうず）に なりました。', 'Tiếng Nhật đã giỏi lên.']] }
  ],
  k: { t: 'Lần đầu uống rượu Nhật', s: [['田中', 'Tanaka'], ['ナム', 'Nam']],
    lines: [
      ['田中', 'ナムさん、日本（にほん）の お酒（さけ）を 飲（の）んだ ことが ありますか。', 'Anh Nam đã từng uống rượu Nhật chưa?'],
      ['ナム', 'いいえ、一度（いちど）も 飲（の）んだ ことが ありません。', 'Chưa, tôi chưa uống lần nào.'],
      ['田中', 'じゃ、今日（きょう） いっしょに 飲（の）みましょう。乾杯（かんぱい）！', 'Vậy hôm nay cùng uống nhé. Cạn ly!'],
      ['ナム', '乾杯（かんぱい）！…おいしいですね。', 'Cạn ly! … Ngon nhỉ.'],
      ['田中', 'ナムさんは 週末（しゅうまつ） 何（なに）を しますか。', 'Cuối tuần anh Nam làm gì?'],
      ['ナム', '掃除（そうじ）したり、日本語（にほんご）を 勉強（べんきょう）したり します。', 'Tôi dọn dẹp, học tiếng Nhật…'],
      ['田中', 'ナムさん、日本語（にほんご）が 上手（じょうず）に なりましたね。', 'Anh Nam, tiếng Nhật của anh giỏi lên rồi đấy.'],
      ['ナム', 'いいえ、まだまだです。', 'Không, tôi còn kém lắm.']
    ],
    n: ['一度（いちど）も ～た ことが ありません: nhấn mạnh "chưa từng lần nào".', 'Khi được khen, người Nhật thường đáp khiêm tốn: いいえ、まだまだです.', '上手（じょうず）に なりました: tính từ な + に なります.'] } },

{ l: 20, t: 'Nói chuyện thân mật',
  p: [
    { n: 'Thể lịch sự và thể thông thường', d: 'Thể lịch sự (です／ます) dùng với người lạ, người trên, khách hàng. Thể thông thường dùng với bạn bè, gia đình, người thân thiết.', ex: [] },
    { n: 'Cách chia thể thông thường', d: 'Động từ: 行（い）く／行（い）かない／行（い）った／行（い）かなかった. Tính từ い: 高（たか）い／高（たか）くない／高（たか）かった／高（たか）くなかった. Tính từ な và danh từ: 暇（ひま）だ／暇（ひま）じゃ ない／暇（ひま）だった／暇（ひま）じゃ なかった.',
      ex: [['明日（あした） 東京（とうきょう）へ 行（い）く。', 'Mai tớ đi Tokyo.'], ['今日（きょう）は 暇（ひま）だ。', 'Hôm nay tớ rảnh.']] },
    { n: 'Câu hỏi thể thông thường', d: 'Thường bỏ か, chỉ cần lên giọng. Với danh từ, tính từ な ở khẳng định hiện tại thì bỏ cả だ: 暇（ひま）？',
      ex: [['コーヒー、飲（の）む？', 'Uống cà phê không?'], ['今晩（こんばん） 暇（ひま）？', 'Tối nay rảnh không?']] },
    { n: 'Lược trợ từ, うん／ううん', d: 'Trong hội thoại thân mật, を, へ, が… hay bị lược. Trả lời: うん (ừ), ううん (không).',
      ex: [['「ご飯（はん） 食（た）べた？」「ううん、まだ。」', '"Ăn cơm chưa?" — "Chưa."']] },
    { n: '～けど', d: 'Dạng thân mật của が: "nhưng", hoặc dùng để mở lời.',
      ex: [['行（い）きたいけど、時間（じかん）が ない。', 'Muốn đi lắm nhưng không có thời gian.']] }
  ],
  k: { t: 'Hẹn bạn đi ăn ramen', s: [['健太', 'Kenta (bạn)'], ['ナム', 'Nam']],
    lines: [
      ['健太', 'ナム、今晩（こんばん） 暇（ひま）？', 'Nam, tối nay rảnh không?'],
      ['ナム', 'うん、暇（ひま）だけど、どうして？', 'Ừ, rảnh, sao thế?'],
      ['健太', '駅（えき）の 前（まえ）に 新（あたら）しい ラーメン屋（や）が あるよ。いっしょに 行（い）かない？', 'Trước ga có quán ramen mới đấy. Đi cùng không?'],
      ['ナム', 'いいね。何時（なんじ）に 行（い）く？', 'Hay đấy. Mấy giờ đi?'],
      ['健太', '7時（しちじ）は どう？', '7 giờ được không?'],
      ['ナム', 'うん、いいよ。じゃ、7時（しちじ）に 駅（えき）で。', 'Ừ, được. Vậy 7 giờ ở ga nhé.']
    ],
    n: ['So sánh: 暇（ひま）？ = 暇（ひま）ですか; 行（い）かない？ = 行（い）きませんか; いいね = いいですね; いいよ = いいですよ.', 'Gọi bạn thân bằng tên không có さん (ナム).', 'Chỉ dùng kiểu nói này với bạn bè; với đồng nghiệp lớn tuổi, khách hàng vẫn dùng です／ます.'] } },

{ l: 21, t: 'Nêu ý kiến, thuật lại lời nói',
  p: [
    { n: '(thể thông thường) と 思（おも）います', d: 'Nêu suy đoán hoặc ý kiến: "tôi nghĩ là ~". Danh từ và tính từ な thêm だ ở khẳng định hiện tại: 学生（がくせい）だと 思（おも）います; các dạng khác giữ nguyên: 学生（がくせい）だったと 思（おも）います, 学生（がくせい）じゃ ないと 思（おも）います. Hỏi ý kiến: ～に ついて どう 思（おも）いますか.',
      ex: [['明日（あした） 雨（あめ）が 降（ふ）ると 思（おも）います。', 'Tôi nghĩ mai trời sẽ mưa.'], ['東京（とうきょう）は 交通（こうつう）が 便利（べんり）だと 思（おも）います。', 'Tôi nghĩ giao thông ở Tokyo tiện lợi.']] },
    { n: '「câu nói」／(thể thông thường) と 言（い）います', d: 'Trích dẫn nguyên văn trong 「」, hoặc thuật lại bằng thể thông thường.',
      ex: [['寝（ね）る まえに、「お休（やす）みなさい」と 言（い）います。', 'Trước khi đi ngủ, người ta nói "chúc ngủ ngon".'], ['田中（たなか）さんは 明日（あした） 休（やす）むと 言（い）いました。', 'Anh Tanaka nói mai sẽ nghỉ.']] },
    { n: '(thể thông thường) でしょう？', d: 'Xác nhận, mong người nghe đồng ý: "~ đúng không?", lên giọng ở cuối. Danh từ, tính từ な ở khẳng định hiện tại bỏ だ: 静（しず）かでしょう？; quá khứ giữ nguyên: 静（しず）かだったでしょう？',
      ex: [['明日（あした） パーティーに 行（い）くでしょう？', 'Mai anh đi tiệc đúng không?']] },
    { n: 'N1 (nơi) で N2 (sự kiện) が あります', d: 'Nói về sự kiện được tổ chức ở đâu. Chú ý dùng で, không dùng に.',
      ex: [['東京（とうきょう）で サッカーの 試合（しあい）が あります。', 'Ở Tokyo có trận bóng đá.']] },
    { n: 'N でも Vませんか', d: 'Gợi ý nhẹ: "~ hay gì đó".',
      ex: [['ちょっと ビールでも 飲（の）みませんか。', 'Đi làm cốc bia hay gì đó không?']] }
  ],
  k: { t: 'Trao đổi ý kiến với đồng nghiệp', s: [['田中', 'Tanaka'], ['ナム', 'Nam']],
    lines: [
      ['田中', 'ナムさん、日本（にほん）の 会社（かいしゃ）に ついて どう 思（おも）いますか。', 'Anh Nam nghĩ thế nào về công ty Nhật?'],
      ['ナム', 'そうですね。みんな よく 働（はたら）くと 思（おも）います。でも、会議（かいぎ）が ちょっと 長（なが）いと 思（おも）います。', 'Để tôi nghĩ… Tôi nghĩ mọi người làm việc rất chăm. Nhưng tôi thấy họp hơi dài.'],
      ['田中', 'そうですね。あ、部長（ぶちょう）は 今日（きょう） 早（はや）く 帰（かえ）ると 言（い）いました。', 'Đúng vậy. À, trưởng bộ phận nói hôm nay sẽ về sớm.'],
      ['ナム', 'じゃ、今晩（こんばん）は 会議（かいぎ）が ないでしょう？', 'Vậy tối nay không có họp đúng không?'],
      ['田中', 'ええ。じゃ、ビールでも 飲（の）みに 行（い）きませんか。', 'Ừ. Vậy đi làm cốc bia hay gì đó không?'],
      ['ナム', 'いいですね。', 'Được đấy.']
    ],
    n: ['そうですね ở đầu câu trả lời = "để tôi nghĩ xem", giúp có thời gian suy nghĩ.', '働（はたら）くと 思（おも）います: trước と 思（おも）います dùng thể thông thường (働（はたら）く, không phải 働（はたら）きます).', 'ないでしょう？: xác nhận điều mình đoán là đúng.'] } },

{ l: 22, t: 'Mệnh đề bổ nghĩa, tìm nhà',
  p: [
    { n: 'Mệnh đề bổ nghĩa cho danh từ', d: 'Đặt cả một mệnh đề (động từ, tính từ ở thể thông thường) ngay TRƯỚC danh từ để mô tả nó. Lưu ý dạng nối: V／tính từ い + N; tính từ な ở hiện tại khẳng định + な + N (静（しず）かな 町（まち）); danh từ ở hiện tại khẳng định + の + N (医者（いしゃ）の 友達（ともだち）).',
      ex: [['これは 私（わたし）が 撮（と）った 写真（しゃしん）です。', 'Đây là bức ảnh tôi chụp.'], ['眼鏡（めがね）を かけて いる 人（ひと）は 田中（たなか）さんです。', 'Người đang đeo kính là anh Tanaka.']] },
    { n: 'Chủ ngữ trong mệnh đề dùng が', d: 'Trong mệnh đề bổ nghĩa, chủ ngữ trung tính dùng が, không dùng は. Trong một số cụm ngắn cũng gặp の: 母（はは）が／の 作（つく）った 料理（りょうり）.',
      ex: [['これは 母（はは）が 作（つく）った 料理（りょうり）です。', 'Đây là món mẹ tôi nấu.']] },
    { n: 'V(từ điển) 時間（じかん）／約束（やくそく）／用事（ようじ）', d: 'Thời gian / hẹn / việc để làm gì.',
      ex: [['朝（あさ）ご飯（はん）を 食（た）べる 時間（じかん）が ありません。', 'Không có thời gian ăn sáng.'], ['友達（ともだち）と 映画（えいが）を 見（み）る 約束（やくそく）が あります。', 'Tôi có hẹn đi xem phim với bạn.']] }
  ],
  k: { t: 'Đi thuê căn hộ', s: [['店員', 'Nhân viên bất động sản'], ['ナム', 'Nam']],
    lines: [
      ['店員', 'どんな 部屋（へや）が いいですか。', 'Anh muốn căn hộ như thế nào ạ?'],
      ['ナム', '駅（えき）から 近（ちか）い 部屋（へや）が いいです。家賃（やちん）は 7万円（ななまんえん）ぐらいが いいです。', 'Tôi muốn căn gần ga. Tiền thuê khoảng 70.000 yên thì tốt.'],
      ['店員', 'じゃ、これは いかがですか。駅（えき）から 歩（ある）いて 5分（ごふん）です。', 'Vậy căn này thì sao ạ? Đi bộ từ ga 5 phút.'],
      ['ナム', '和室（わしつ）が ありますね。これは 何（なん）ですか。', 'Có phòng kiểu Nhật nhỉ. Cái này là gì vậy?'],
      ['店員', '押（お）し入（い）れです。布団（ふとん）を 入（い）れる 所（ところ）です。', 'Là tủ âm tường. Chỗ để cất chăn đệm.'],
      ['ナム', 'そうですか。この 部屋（へや）を 見（み）る ことが できますか。', 'Vậy à. Tôi có thể xem căn này không?'],
      ['店員', 'ええ。今（いま）から 行（い）きましょうか。', 'Được ạ. Bây giờ mình đi luôn nhé?']
    ],
    n: ['駅（えき）から 近（ちか）い 部屋（へや）: tính từ đi cùng bổ ngữ đứng trước danh từ.', '布団（ふとん）を 入（い）れる 所（ところ）: "chỗ để cất chăn đệm" — mệnh đề động từ bổ nghĩa cho 所（ところ）.', 'Giá thuê trong hội thoại chỉ là ví dụ.'] } },

{ l: 23, t: 'Khi…, hễ… thì…, hỏi đường',
  p: [
    { n: '～とき、～', d: '"Khi ~". Trước とき: động từ thể từ điển/ない/た, tính từ い, tính từ な + な, danh từ + の. Chú ý quan hệ thời gian: V(từ điển) とき = lúc hành động chưa xong (sắp, đang chuẩn bị); Vた とき = lúc hành động đã xong.',
      ex: [['暇（ひま）な とき、映画（えいが）を 見（み）ます。', 'Lúc rảnh tôi xem phim.'], ['国（くに）へ 帰（かえ）る とき、かばんを 買（か）いました。', 'Lúc chuẩn bị về nước, tôi đã mua một chiếc cặp.'], ['国（くに）へ 帰（かえ）った とき、友達（ともだち）に 会（あ）いました。', 'Khi về đến nước, tôi đã gặp bạn.']] },
    { n: 'V(từ điển) と、～', d: '"Hễ ~ thì ~": kết quả tất yếu, cách dùng máy móc, chỉ đường. Vế sau không dùng ý muốn, nhờ vả (～たい, ～て ください).',
      ex: [['この ボタンを 押（お）すと、お釣（つ）りが 出（で）ます。', 'Bấm nút này thì tiền thừa sẽ ra.'], ['右（みぎ）へ 曲（ま）がると、郵便局（ゆうびんきょく）が あります。', 'Rẽ phải thì có bưu điện.']] },
    { n: 'N (nơi) を V (di chuyển)', d: 'を chỉ nơi đi qua với 渡（わた）ります, 曲（ま）がります, 歩（ある）きます, 散歩（さんぽ）します.',
      ex: [['橋（はし）を 渡（わた）ります。', 'Đi qua cầu.'], ['次（つぎ）の 角（かど）を 左（ひだり）へ 曲（ま）がります。', 'Rẽ trái ở góc tiếp theo.']] }
  ],
  k: { t: 'Hỏi đường đến tòa thị chính', s: [['ナム', 'Nam'], ['女の人', 'Người phụ nữ']],
    lines: [
      ['ナム', 'すみません。市役所（しやくしょ）は どこですか。', 'Xin lỗi, tòa thị chính ở đâu ạ?'],
      ['女の人', 'この 道（みち）を まっすぐ 行（い）くと、交差点（こうさてん）が あります。', 'Đi thẳng đường này thì sẽ có ngã tư.'],
      ['女の人', 'その 交差点（こうさてん）を 右（みぎ）へ 曲（ま）がると、左（ひだり）に 大（おお）きい 建物（たてもの）が あります。それが 市役所（しやくしょ）です。', 'Rẽ phải ở ngã tư đó thì bên trái có tòa nhà lớn. Đó là tòa thị chính.'],
      ['ナム', 'まっすぐ 行（い）って、交差点（こうさてん）を 右（みぎ）ですね。', 'Đi thẳng, đến ngã tư thì rẽ phải nhỉ.'],
      ['女の人', 'ええ、そうです。', 'Vâng, đúng rồi.'],
      ['ナム', 'どうも ありがとう ございました。', 'Cảm ơn chị nhiều.']
    ],
    n: ['～と、～が あります: cách chỉ đường rất phổ biến.', 'Nhắc lại lời chỉ đường để xác nhận (まっすぐ 行（い）って、…ですね) là thói quen tốt.', '交差点（こうさてん）を 右（みぎ）へ: を chỉ điểm đi qua.'] } },

{ l: 24, t: 'Cho và nhận hành động',
  p: [
    { n: 'くれます', d: 'Người khác cho TÔI (hoặc người nhà tôi). Khi người nhận là mình thì không dùng あげます.',
      ex: [['田中（たなか）さんは 私（わたし）に 本（ほん）を くれました。', 'Anh Tanaka đã cho tôi quyển sách.']] },
    { n: 'Vて あげます', d: 'A は B に ～て あげます = A làm việc gì đó cho B (A thường là mình hoặc người phía mình). Với người trên, dùng ～ましょうか thay vì ～て あげます (tránh nghe như ban ơn).',
      ex: [['友達（ともだち）に 写真（しゃしん）を 撮（と）って あげました。', 'Tôi đã chụp ảnh cho bạn.']] },
    { n: 'Vて もらいます', d: 'B は A に ～て もらいます = B được A làm cho; người nhận là chủ ngữ, người làm + に. Thể hiện lòng biết ơn.',
      ex: [['田中（たなか）さんに 駅（えき）まで 送（おく）って もらいました。', 'Tôi được anh Tanaka đưa ra ga.']] },
    { n: 'Vて くれます', d: 'Ai đó làm gì cho mình; chủ ngữ là người làm, dùng が／は.',
      ex: [['母（はは）が セーターを 送（おく）って くれました。', 'Mẹ đã gửi áo len cho tôi.']] },
    { n: 'だれが ～て くれましたか', d: 'Hỏi ai là người làm: từ để hỏi đi với が, câu trả lời cũng dùng が.',
      ex: [['「だれが 手伝（てつだ）って くれましたか。」「田中（たなか）さんが 手伝（てつだ）って くれました。」', '"Ai đã giúp anh vậy?" — "Anh Tanaka đã giúp tôi."']] }
  ],
  k: { t: 'Kể chuyện chuyển nhà', s: [['田中', 'Tanaka'], ['ナム', 'Nam']],
    lines: [
      ['田中', 'ナムさん、引（ひ）っ越（こ）しは 大変（たいへん）でしたか。', 'Anh Nam, chuyển nhà có vất vả không?'],
      ['ナム', 'ええ。でも、会社（かいしゃ）の 人（ひと）が 手伝（てつだ）って くれました。', 'Có ạ. Nhưng người trong công ty đã giúp tôi.'],
      ['田中', 'そうですか。よかったですね。', 'Vậy à. Tốt quá nhỉ.'],
      ['ナム', '鈴木（すずき）さんが 車（くるま）を 貸（か）して くれましたから、助（たす）かりました。', 'Anh Suzuki cho tôi mượn xe nên đỡ cho tôi quá.'],
      ['田中', '荷物（にもつ）は 多（おお）かったですか。', 'Đồ đạc có nhiều không?'],
      ['ナム', 'ええ。佐藤（さとう）さんに 運（はこ）んで もらいました。', 'Có ạ. Tôi được anh Sato khiêng giúp.']
    ],
    n: ['～て くれました (chủ ngữ là người giúp, người nhận là mình) và ～に ～て もらいました (chủ ngữ là người nhận) cùng diễn tả việc được giúp. Trong các ví dụ ở đây người nhận là mình.', '助（たす）かりました: "đỡ cho tôi quá", câu cảm ơn tự nhiên sau khi được giúp.', 'よかったですね: chia vui với người nói.'] } },

{ l: 25, t: 'Giả định, chia tay',
  p: [
    { n: '(thể た thông thường) + ら、～ (nếu)', d: 'Giả định: "nếu ~ thì ~". Cách chia: lấy thể た rồi thêm ら: 行（い）った → 行（い）ったら, 安（やす）かった → 安（やす）かったら, 暇（ひま）だった → 暇（ひま）だったら. Vế sau được dùng cả ý muốn, nhờ vả, rủ rê.',
      ex: [['お金（かね）が あったら、旅行（りょこう）します。', 'Nếu có tiền tôi sẽ đi du lịch.'], ['暇（ひま）だったら、手伝（てつだ）って ください。', 'Nếu rảnh thì giúp tôi với.'], ['安（やす）かったら、買（か）います。', 'Nếu rẻ thì tôi mua.']] },
    { n: 'Vたら、～ (sau khi)', d: 'Với việc chắc chắn sẽ xảy ra: "sau khi ~ thì ~".',
      ex: [['駅（えき）に 着（つ）いたら、電話（でんわ）して ください。', 'Đến ga thì gọi điện cho tôi nhé.']] },
    { n: 'Vて／い-adj くて／な-adj・N で + も、～', d: '"Dù ~ cũng ~".',
      ex: [['雨（あめ）が 降（ふ）っても、行（い）きます。', 'Dù mưa tôi vẫn đi.'], ['日曜日（にちようび）でも、働（はたら）きます。', 'Dù là Chủ Nhật tôi vẫn làm việc.']] },
    { n: 'もし ～たら／いくら ～ても', d: 'もし nhấn mạnh giả định; いくら ～ても = "dù ~ bao nhiêu đi nữa".',
      ex: [['もし 1億円（いちおくえん） あったら、何（なに）を しますか。', 'Nếu có 100 triệu yên anh sẽ làm gì?'], ['いくら 考（かんが）えても、わかりません。', 'Nghĩ mãi vẫn không hiểu.']] }
  ],
  k: { t: 'Chia tay khi chuyển công tác', s: [['部長', 'Trưởng bộ phận'], ['ナム', 'Nam']],
    lines: [
      ['部長', 'ナムさん、来月（らいげつ）から 大阪（おおさか）ですね。', 'Anh Nam, từ tháng sau anh ở Osaka nhỉ.'],
      ['ナム', 'はい。部長（ぶちょう）、いろいろ お世話（せわ）に なりました。', 'Vâng. Thưa trưởng bộ phận, cảm ơn anh đã giúp đỡ tôi nhiều.'],
      ['部長', '大阪（おおさか）へ 行（い）っても、頑張（がんば）って ください。', 'Sang Osaka rồi anh cũng cố gắng nhé.'],
      ['ナム', 'はい、頑張（がんば）ります。', 'Vâng, tôi sẽ cố gắng.'],
      ['部長', '東京（とうきょう）へ 来（き）たら、ぜひ 連絡（れんらく）して ください。', 'Khi nào lên Tokyo thì nhất định liên lạc nhé.'],
      ['ナム', 'はい、必（かなら）ず 連絡（れんらく）します。', 'Vâng, nhất định tôi sẽ liên lạc.'],
      ['部長', 'じゃ、どうぞ お元気（げんき）で。', 'Vậy chúc anh mạnh khỏe.'],
      ['ナム', '部長（ぶちょう）も お元気（げんき）で。', 'Anh cũng giữ gìn sức khỏe ạ.']
    ],
    n: ['いろいろ お世話（せわ）に なりました: câu cảm ơn khi kết thúc một thời gian làm việc, sống cùng.', '行（い）っても: ても = dù ~ vẫn ~, ở đây là "sang Osaka rồi vẫn cố gắng"; 来（き）たら: khi đến (たら).', 'どうぞ お元気（げんき）で: lời chào khi chia tay lâu dài.'] } }
);

/* Bài tập: [câu có ＿＿, gợi ý nghĩa, [đáp án…], chỉ số đáp án đúng, giải thích] */
const QUIZ = {
1: [
  ['私（わたし）＿＿ ナムです。', 'Tôi là Nam.', ['は', 'を', 'へ', 'で'], 0, 'は đánh dấu chủ đề: N1 は N2 です.'],
  ['ナムさんは 学生（がくせい）＿＿ ありません。', 'Anh Nam không phải là sinh viên.', ['じゃ', 'は', 'が', 'の'], 0, 'Phủ định của です là じゃ ありません.'],
  ['田中（たなか）さんは 会社員（かいしゃいん）です。ナムさん＿＿ 会社員（かいしゃいん）です。', 'Anh Nam cũng là nhân viên công ty.', ['も', 'の', 'を', 'か'], 0, 'も = "cũng", đứng thay cho は.']
],
2: [
  ['＿＿ 本（ほん）は 私（わたし）のです。', 'Quyển sách này là của tôi.', ['この', 'これ', 'ここ', 'どれ'], 0, 'この phải đi kèm danh từ; これ đứng một mình.'],
  ['「それは 何（なん）ですか。」「＿＿は 辞書（じしょ）です。」', 'Người nghe cầm vật đó: "Cái này là từ điển."', ['これ', 'この', 'ここ', 'あの'], 0, 'Vật ở gần mình thì gọi là これ; この không đứng một mình được.'],
  ['これは 車（くるま）＿＿ 雑誌（ざっし）です。', 'Đây là tạp chí về ô tô.', ['の', 'は', 'を', 'へ'], 0, 'N1 の N2: N2 có nội dung về N1.']
],
3: [
  ['「トイレは ＿＿ですか。」「あそこです。」', 'Nhà vệ sinh ở đâu?', ['どこ', 'だれ', 'いつ', 'なん'], 0, 'どこ hỏi nơi chốn.'],
  ['「これは ＿＿ですか。」「3,000円（さんぜんえん）です。」', 'Cái này bao nhiêu tiền?', ['いくら', 'どこ', 'だれ', 'なん'], 0, 'いくら hỏi giá tiền.'],
  ['すみません、これ＿＿ ください。', 'Cho tôi cái này.', ['を', 'へ', 'に', 'で'], 0, 'N を ください: xin, mua một món đồ.']
],
4: [
  ['毎朝（まいあさ） 6時（ろくじ）＿＿ 起（お）きます。', 'Sáng nào tôi cũng dậy lúc 6 giờ.', ['に', 'で', 'を', 'へ'], 0, 'Giờ cụ thể + に.'],
  ['9時（くじ）から 5時（ごじ）＿＿ 働（はたら）きます。', 'Tôi làm việc từ 9 giờ đến 5 giờ.', ['まで', 'から', 'に', 'と'], 0, 'から ～ まで = từ ~ đến ~.'],
  ['昨日（きのう） 勉強（べんきょう）＿＿。', 'Hôm qua tôi đã không học.', ['しませんでした', 'しません', 'しました', 'します'], 0, 'Quá khứ phủ định: ～ませんでした.']
],
5: [
  ['来週（らいしゅう） 大阪（おおさか）＿＿ 行（い）きます。', 'Tuần sau tôi đi Osaka.', ['へ', 'を', 'で', 'が'], 0, 'へ chỉ hướng di chuyển (cũng có thể dùng に).'],
  ['電車（でんしゃ）＿＿ 会社（かいしゃ）へ 行（い）きます。', 'Tôi đi làm bằng tàu điện.', ['で', 'に', 'を', 'と'], 0, 'で chỉ phương tiện.'],
  ['友達（ともだち）＿＿ 日本（にほん）へ 来（き）ました。', 'Tôi đến Nhật cùng bạn.', ['と', 'で', 'を', 'に'], 0, 'N (người) と = cùng với.']
],
6: [
  ['駅（えき）＿＿ 新聞（しんぶん）を 買（か）います。', 'Tôi mua báo ở ga.', ['で', 'に', 'を', 'へ'], 0, 'で chỉ nơi diễn ra hành động.'],
  ['いっしょに 昼（ひる）ご飯（はん）を 食（た）べ＿＿。', 'Cùng ăn trưa không?', ['ませんか', 'ません', 'ました', 'ませんでした'], 0, 'Rủ rê lịch sự: ～ませんか.'],
  ['「今晩（こんばん）、いっしょに ビールを 飲（の）みませんか。」「今晩（こんばん）は ＿＿…。」', 'Từ chối khéo: "Tối nay thì hơi…"', ['ちょっと', 'とても', 'いつも', 'よく'], 0, 'Bỏ lửng với ちょっと… là cách từ chối lịch sự.']
],
7: [
  ['箸（はし）＿＿ 食（た）べます。', 'Tôi ăn bằng đũa.', ['で', 'を', 'に', 'と'], 0, 'で chỉ công cụ.'],
  ['友達（ともだち）＿＿ 花（はな）を あげました。', 'Tôi đã tặng hoa cho bạn.', ['に', 'を', 'で', 'から'], 0, 'Người nhận + に + あげます.'],
  ['「もう 昼（ひる）ご飯（はん）を 食（た）べましたか。」「いいえ、＿＿。」', '"Chưa."', ['まだです', '食（た）べませんでした', 'もうです', 'まだ 食（た）べました'], 0, 'Với もう ～ましたか, trả lời phủ định là まだです, không dùng ～ませんでした.']
],
8: [
  ['ハノイは にぎやか＿＿ 町（まち）です。', 'Hà Nội là thành phố náo nhiệt.', ['な', 'の', 'い', 'で'], 0, 'Tính từ な + な + danh từ.'],
  ['この 店（みせ）は あまり 高（たか）＿＿。', 'Quán này không đắt lắm.', ['くないです', 'いです', 'かったです', 'いじゃ ありません'], 0, 'あまり + phủ định; phủ định tính từ い: bỏ い thêm くないです.'],
  ['日本（にほん）の 生活（せいかつ）は ＿＿ですか。', 'Cuộc sống ở Nhật thế nào?', ['どう', 'どんな', 'どれ', 'どこ'], 0, 'どう hỏi cảm nhận; どんな phải đi kèm danh từ.']
],
9: [
  ['私（わたし）は 日本（にほん）の 料理（りょうり）＿＿ 好（す）きです。', 'Tôi thích món Nhật.', ['が', 'を', 'に', 'で'], 0, 'Đối tượng của 好（す）き dùng が.'],
  ['時間（じかん）が ありません＿＿、新聞（しんぶん）を 読（よ）みません。', 'Vì không có thời gian nên tôi không đọc báo.', ['から', 'が', 'まで', 'と'], 0, 'S1 から、S2: S1 là lý do.'],
  ['お金（かね）が ＿＿ ありません。', 'Tôi hoàn toàn không có tiền.', ['全然（ぜんぜん）', 'とても', 'よく', 'いつも'], 0, '全然（ぜんぜん） + phủ định = hoàn toàn không.']
],
10: [
  ['駅（えき）の 前（まえ）＿＿ 銀行（ぎんこう）が あります。', 'Trước ga có ngân hàng.', ['に', 'で', 'を', 'へ'], 0, 'Nơi tồn tại + に + あります／います.'],
  ['公園（こうえん）に 子（こ）どもが ＿＿。', 'Ở công viên có trẻ con.', ['います', 'あります', 'いきます', 'です'], 0, 'Người, động vật dùng います.'],
  ['箱（はこ）の 中（なか）に 手紙（てがみ）＿＿ 写真（しゃしん）が あります。', 'Trong hộp có thư, ảnh… (và còn vài thứ khác).', ['や', 'と', 'の', 'も'], 0, 'や liệt kê không đầy đủ; と liệt kê đủ hết.']
],
11: [
  ['りんごを ＿＿ 買（か）いました。', 'Tôi đã mua 4 quả táo.', ['四（よっ）つ', '四人（よにん）', '四枚（よんまい）', '四台（よんだい）'], 0, 'Đồ vật nói chung đếm bằng ～つ.'],
  ['切手（きって）を 3＿＿ ください。', 'Cho tôi 3 con tem.', ['枚（まい）', 'つ', '台（だい）', '人（にん）'], 0, 'Vật mỏng (tem, giấy, áo…) đếm bằng 枚（まい）.'],
  ['1週間（いっしゅうかん）＿＿ 2回（にかい） 日本語（にほんご）を 勉強（べんきょう）します。', 'Mỗi tuần tôi học tiếng Nhật 2 lần.', ['に', 'で', 'を', 'が'], 0, 'Khoảng thời gian + に + số lần.']
],
12: [
  ['昨日（きのう）の パーティーは 楽（たの）し＿＿。', 'Bữa tiệc hôm qua vui lắm.', ['かったです', 'いでした', 'いです', 'くないでした'], 0, 'Quá khứ tính từ い: bỏ い thêm かったです (không nói ～いでした).'],
  ['ハノイは 東京（とうきょう）＿＿ 暑（あつ）いです。', 'Hà Nội nóng hơn Tokyo.', ['より', 'ほう', 'から', 'まで'], 0, 'N1 は N2 より ～ = N1 ~ hơn N2.'],
  ['「コーヒーと 紅茶（こうちゃ）と どちらが 好（す）きですか。」「コーヒーの ＿＿が 好（す）きです。」', 'Tôi thích cà phê hơn.', ['ほう', 'より', 'どちら', 'いちばん'], 0, 'Trả lời câu hỏi chọn 1 trong 2: N の ほうが ～.']
],
13: [
  ['新（あたら）しい 車（くるま）＿＿ 欲（ほ）しいです。', 'Tôi muốn có xe mới.', ['が', 'を', 'に', 'で'], 0, 'N が 欲（ほ）しいです.'],
  ['沖縄（おきなわ）へ 行（い）き＿＿です。', 'Tôi muốn đi Okinawa.', ['たい', 'ほしい', 'ます', 'ません'], 0, 'V (bỏ ます) + たいです = muốn làm.'],
  ['デパートへ 買（か）い物（もの）＿＿ 行（い）きます。', 'Tôi đến trung tâm thương mại để mua sắm.', ['に', 'を', 'で', 'が'], 0, 'Mục đích + に + 行（い）きます.']
],
14: [
  ['「待（ま）ちます」→ thể て', '', ['待（ま）って', '待（ま）んで', '待（ま）いて', '待（ま）して'], 0, 'Nhóm I: い・ち・り → って.'],
  ['「飲（の）みます」→ thể て', '', ['飲（の）んで', '飲（の）って', '飲（の）いて', '飲（の）みて'], 0, 'Nhóm I: み・び・に → んで.'],
  ['「荷物（にもつ）を 持（も）ち＿＿。」「すみません。お願（ねが）いします。」', 'Để tôi xách đồ cho nhé?', ['ましょうか', 'ませんか', 'ました', 'ません'], 0, 'Vましょうか: đề nghị giúp người khác.'],
  ['雨（あめ）が 降（ふ）って ＿＿。', 'Trời đang mưa.', ['います', 'あります', 'ください', 'きます'], 0, 'Vて います: đang diễn ra.']
],
15: [
  ['写真（しゃしん）を 撮（と）っても ＿＿ですか。', 'Tôi chụp ảnh được không?', ['いい', 'いけません', 'ください', 'あります'], 0, 'Xin phép: Vても いいですか.'],
  ['ここで たばこを 吸（す）っては ＿＿。', 'Không được hút thuốc ở đây.', ['いけません', 'いいです', 'ください', 'います'], 0, 'Cấm đoán: Vては いけません.'],
  ['「田中（たなか）さんの 住所（じゅうしょ）を 知（し）って いますか。」「いいえ、＿＿。」', '"Không, tôi không biết."', ['知（し）りません', '知（し）って いません', '知（し）りませんでした', '知（し）って いました'], 0, 'Trả lời phủ định cho câu hỏi 知（し）って いますか: いいえ、知（し）りません.']
],
16: [
  ['この 部屋（へや）は 広（ひろ）＿＿、明（あか）るいです。', 'Căn phòng này rộng và sáng.', ['くて', 'いで', 'くで', 'いて'], 0, 'Nối tính từ い: bỏ い thêm くて.'],
  ['田中（たなか）さんは 会社員（かいしゃいん）＿＿、独身（どくしん）です。', 'Anh Tanaka là nhân viên công ty và còn độc thân.', ['で', 'くて', 'て', 'な'], 0, 'Nối danh từ, tính từ な: dùng で.'],
  ['仕事（しごと）が 終（お）わって ＿＿、泳（およ）ぎに 行（い）きます。', 'Xong việc rồi tôi đi bơi.', ['から', 'まで', 'より', 'に'], 0, 'Vて から = sau khi ~.']
],
17: [
  ['「書（か）きます」→ thể ない', '', ['書（か）かない', '書（か）きない', '書（か）くない', '書（か）けない'], 0, 'Nhóm I: âm hàng i → hàng a + ない: 書（か）かない. (書（か）けない là phủ định của thể khả năng, "không viết được", học ở bài 27 – Sơ cấp II.)'],
  ['薬（くすり）を 飲（の）ま＿＿。', 'Tôi phải uống thuốc.', ['なければ なりません', 'なくても いいです', 'ないで ください', 'ないです'], 0, 'Vなければ なりません = phải ~.'],
  ['ここで 写真（しゃしん）を 撮（と）ら＿＿。', 'Xin đừng chụp ảnh ở đây.', ['ないで ください', 'なければ なりません', 'なくても いいです', 'ないです'], 0, 'Vないで ください = xin đừng ~.']
],
18: [
  ['「飲（の）みます」→ thể từ điển', '', ['飲（の）む', '飲（の）る', '飲（の）みる', '飲（の）まる'], 0, 'Nhóm I: âm hàng i → hàng u.'],
  ['ピアノを 弾（ひ）く ＿＿が できます。', 'Tôi biết chơi piano.', ['こと', 'もの', 'ところ', 'とき'], 0, 'V (từ điển) こと が できます.'],
  ['寝（ね）る ＿＿、本（ほん）を 読（よ）みます。', 'Trước khi ngủ tôi đọc sách.', ['まえに', 'あとで', 'で', 'より'], 0, 'V (từ điển) まえに = trước khi ~. (あとで phải đi với thể た: 寝（ね）た あとで – học ở Sơ cấp II.)']
],
19: [
  ['「行（い）きます」→ thể た', '', ['行（い）った', '行（い）いた', '行（い）きた', '行（い）んだ'], 0, '行（い）きます là ngoại lệ: 行（い）って → 行（い）った.'],
  ['富士山（ふじさん）に 登（のぼ）った ＿＿が あります。', 'Tôi đã từng leo núi Phú Sĩ.', ['こと', 'もの', 'ところ', 'とき'], 0, 'Vた ことが あります = đã từng ~.'],
  ['寒（さむ）＿＿ なりました。', 'Trời trở lạnh rồi.', ['く', 'に', 'な', 'い'], 0, 'Tính từ い: bỏ い + く + なります.']
],
20: [
  ['「暇（ひま）ですか」→ thể thông thường', 'Hỏi bạn thân: "Rảnh không?"', ['暇（ひま）？', '暇（ひま）だ？', '暇（ひま）な？', '暇（ひま）い？'], 0, 'Câu hỏi thông thường với danh từ, tính từ な: bỏ だ, chỉ lên giọng.'],
  ['「行（い）きませんか」→ thể thông thường', 'Rủ bạn: "Đi không?"', ['行（い）かない？', '行（い）きない？', '行（い）かなかった？', '行（い）けない？'], 0, 'Thể ない + lên giọng = rủ rê thân mật.'],
  ['「もう 食（た）べた？」「＿＿、まだ。」', '"Chưa."', ['ううん', 'うん', 'はい', 'ええ'], 0, 'ううん = không (thân mật); うん = ừ.']
],
21: [
  ['明日（あした） 雨（あめ）が ＿＿と 思（おも）います。', 'Tôi nghĩ mai trời sẽ mưa.', ['降（ふ）る', '降（ふ）ります', '降（ふ）って', '降（ふ）り'], 0, 'Trước と 思（おも）います dùng thể thông thường.'],
  ['東京（とうきょう）は 便利（べんり）＿＿と 思（おも）います。', 'Tôi nghĩ Tokyo tiện lợi.', ['だ', 'な', 'の', 'です'], 0, 'Tính từ な, danh từ + だ + と 思（おも）います.'],
  ['田中（たなか）さんは 明日（あした） 休（やす）む＿＿ 言（い）いました。', 'Anh Tanaka nói mai sẽ nghỉ.', ['と', 'を', 'に', 'が'], 0, 'Thuật lại lời nói: ～と 言（い）いました.']
],
22: [
  ['これは 母（はは）＿＿ 作（つく）った 料理（りょうり）です。', 'Đây là món mẹ tôi nấu.', ['が', 'は', 'を', 'で'], 0, 'Chủ ngữ trong mệnh đề bổ nghĩa dùng が, không dùng は.'],
  ['眼鏡（めがね）を かけて ＿＿ 人（ひと）は 田中（たなか）さんです。', 'Người đang đeo kính là anh Tanaka.', ['いる', 'います', 'いて', 'いれば'], 0, 'Trước danh từ dùng thể thông thường: いる, không dùng います.'],
  ['朝（あさ）ご飯（はん）を 食（た）べる ＿＿が ありません。', 'Không có thời gian ăn sáng.', ['時間（じかん）', '人（ひと）', '前（まえ）', '方（かた）'], 0, 'V (từ điển) 時間（じかん）が ありません = không có thời gian để ~.']
],
23: [
  ['暇（ひま）＿＿ とき、映画（えいが）を 見（み）ます。', 'Lúc rảnh tôi xem phim.', ['な', 'の', 'だ', 'で'], 0, 'Tính từ な + な + とき; danh từ + の + とき.'],
  ['この ボタンを 押（お）す＿＿、お釣（つ）りが 出（で）ます。', 'Bấm nút này thì tiền thừa sẽ ra.', ['と', 'たら', 'て', 'ても'], 0, 'V (từ điển) と、～ = hễ ~ thì ~. (Nếu dùng たら thì lấy thể た là 押（お）した rồi thêm ら: 押（お）したら; sau 押（お）す chỉ điền được と.)'],
  ['橋（はし）＿＿ 渡（わた）ります。', 'Đi qua cầu.', ['を', 'に', 'で', 'が'], 0, 'を chỉ nơi đi qua với động từ di chuyển.']
],
24: [
  ['田中（たなか）さんは 私（わたし）に 本（ほん）を ＿＿。', 'Anh Tanaka đã cho tôi sách.', ['くれました', 'あげました', 'もらいました', 'くれます'], 0, 'Người khác cho mình: くれます (quá khứ: くれました).'],
  ['私（わたし）は 田中（たなか）さんに 駅（えき）まで 送（おく）って ＿＿。', 'Tôi được anh Tanaka đưa ra ga.', ['もらいました', 'くれました', 'あげました', 'いました'], 0, 'Mình là chủ ngữ, được người khác làm cho: Vて もらいます.'],
  ['母（はは）が セーターを 送（おく）って ＿＿。', 'Mẹ đã gửi áo len cho tôi.', ['くれました', 'もらいました', 'あげました', 'いました'], 0, 'Người khác làm cho mình, người làm là chủ ngữ: Vて くれます.']
],
25: [
  ['お金（かね）が あっ＿＿、旅行（りょこう）します。', 'Nếu có tiền tôi sẽ đi du lịch.', ['たら', 'ても', 'て', 'と'], 0, 'Giả định: thể た + ら.'],
  ['雨（あめ）が 降（ふ）っ＿＿、行（い）きます。', 'Dù mưa tôi vẫn đi.', ['ても', 'たら', 'て', 'と'], 0, 'Vても = dù ~.'],
  ['駅（えき）に 着（つ）い＿＿、電話（でんわ）して ください。', 'Đến ga thì gọi điện cho tôi nhé.', ['たら', 'ても', 'と', 'から'], 0, 'Vたら: sau khi việc chắc chắn xảy ra; vế sau được dùng nhờ vả.']
]
};

/* Bài tập bổ sung (nối tiếp vào QUIZ, giữ nguyên thứ tự câu cũ để không làm lệch lịch ôn) */
const QUIZ_ADD = {
1: [
  ['「お名前（なまえ）は？」「ナム＿＿。」', 'Tôi là Nam.', ['です', 'は', 'か', 'の'], 0, 'Câu danh từ kết thúc bằng です.'],
  ['「田中（たなか）さんは 先生（せんせい）ですか。」「いいえ、先生（せんせい）＿＿。」', 'Không, không phải giáo viên.', ['じゃ ありません', 'です', 'ですか', 'も です'], 0, 'Trả lời phủ định: いいえ、～じゃ ありません.'],
  ['「失礼（しつれい）ですが、＿＿ですか。」「30歳（さんじゅっさい）です。」', 'Xin lỗi, anh bao nhiêu tuổi ạ?', ['おいくつ', 'どなた', 'だれ', 'どこ'], 0, 'Hỏi tuổi lịch sự: おいくつですか.']
],
2: [
  ['「これは だれの 傘（かさ）ですか。」「私（わたし）＿＿です。」', 'Của tôi.', ['の', 'は', 'を', 'へ'], 0, '私（わたし）のです = (cái) của tôi; danh từ sau の được lược.'],
  ['「これは 9ですか、7ですか。」「＿＿。」', 'Là số 9.', ['9です', 'はい、そうです', 'いいえ、違（ちが）います', 'そうですか'], 0, 'Câu hỏi lựa chọn không trả lời bằng はい／いいえ.'],
  ['「それは 辞書（じしょ）ですか。」「はい、＿＿。」', 'Vâng, đúng vậy.', ['そうです', 'そうですか', '違（ちが）います', 'ありません'], 0, 'そうです = đúng vậy; そうですか = vậy à.']
],
3: [
  ['「お国（くに）は ＿＿ですか。」「ベトナムです。」', 'Anh/chị đến từ nước nào?', ['どちら', 'だれ', 'いくら', 'いつ'], 0, 'どちら: cách hỏi lịch sự về nơi chốn, đất nước, công ty.'],
  ['「トイレは どこですか。」「＿＿です。」', 'Ở đằng kia.', ['あそこ', 'あれ', 'あの', 'ここ'], 0, 'あそこ chỉ nơi chốn ở xa; あれ chỉ đồ vật; あの phải đi kèm danh từ.'],
  ['「この 時計（とけい）は いくらですか。」「1万（いちまん）＿＿です。」', '10.000 yên.', ['円（えん）', '人（じん）', '時（じ）', '階（かい）'], 0, '円（えん） là đơn vị tiền yên.']
],
4: [
  ['「今（いま） 何時（なんじ）ですか。」「9時（くじ）＿＿です。」', '9 giờ rưỡi.', ['半（はん）', '分（ふん）', '時（じ）', '午後（ごご）'], 0, '半（はん） = rưỡi, đứng sau giờ.'],
  ['明日（あした）＿＿ 働（はたら）きます。', 'Ngày mai tôi đi làm.', ['(không cần trợ từ)', 'に', 'で', 'を'], 0, 'Không dùng に sau 明日（あした）, 今日（きょう）, 毎日（まいにち）….'],
  ['毎晩（まいばん） 勉強（べんきょう）し＿＿。', 'Tối nào tôi cũng học.', ['ます', 'ません', 'ませんでした', 'ましょうか'], 0, 'Thói quen hiện tại dùng ～ます.']
],
5: [
  ['一人（ひとり）＿＿ 行（い）きます。', 'Tôi đi một mình.', ['で', 'と', 'に', 'を'], 0, '一人（ひとり）で = một mình.'],
  ['「日曜日（にちようび） どこへ 行（い）きましたか。」「どこ＿＿ 行（い）きませんでした。」', 'Tôi không đi đâu cả.', ['も', 'へ', 'に', 'で'], 0, 'Từ để hỏi + も + phủ định = không … cả.'],
  ['駅（えき）から 歩（ある）＿＿ 帰（かえ）りました。', 'Tôi đi bộ từ ga về.', ['いて', 'きで', 'くで', 'きて'], 0, 'Đi bộ: 歩（ある）いて (không dùng で).']
],
6: [
  ['日曜日（にちようび） 何（なに）＿＿ しますか。', 'Chủ Nhật anh làm gì?', ['を', 'が', 'へ', 'で'], 0, '何（なに）を しますか: hỏi làm gì.'],
  ['「いっしょに 行（い）きませんか。」「ええ、行（い）き＿＿。」', 'Ừ, đi thôi.', ['ましょう', 'ませんか', 'ません', 'ました'], 0, 'Đáp lại lời rủ: ええ、～ましょう.'],
  ['週末（しゅうまつ）、テニス＿＿ します。', 'Cuối tuần tôi chơi tennis.', ['を', 'へ', 'で', 'が'], 0, 'N を します.']
],
7: [
  ['日本語（にほんご）＿＿ メールを 書（か）きます。', 'Tôi viết email bằng tiếng Nhật.', ['で', 'を', 'に', 'と'], 0, 'で chỉ phương tiện, kể cả ngôn ngữ.'],
  ['田中（たなか）さん＿＿ 本（ほん）を 借（か）りました。', 'Tôi mượn sách của anh Tanaka.', ['に', 'を', 'で', 'へ'], 0, 'Mượn của ai: (người) に 借（か）ります (cũng dùng được から).'],
  ['「Cảm ơn」は 日本語（にほんご）＿＿ 何（なん）ですか。', '"Cảm ơn" tiếng Nhật là gì?', ['で', 'に', 'を', 'の'], 0, '～は ～語（ご）で 何（なん）ですか.']
],
8: [
  ['静（しず）か＿＿ 町（まち）です。', 'Đây là thị trấn yên tĩnh.', ['な', 'の', 'い', 'に'], 0, 'Tính từ な + な + danh từ.'],
  ['この 本（ほん）は おもしろい＿＿、高（たか）いです。', 'Cuốn sách này hay nhưng đắt.', ['ですが', 'ですから', 'です', 'と'], 0, '～が、～ nối hai vế trái ngược.'],
  ['「日本（にほん）の 生活（せいかつ）は どうですか。」「＿＿ 楽（たの）しいです。」', 'Rất vui.', ['とても', 'あまり', 'どんな', 'どう'], 0, 'とても đi với câu khẳng định; あまり, 全然（ぜんぜん） đi với phủ định.']
],
9: [
  ['日本語（にほんご）＿＿ 少（すこ）し わかります。', 'Tôi hiểu một chút tiếng Nhật.', ['が', 'を', 'に', 'へ'], 0, 'わかります đi với が.'],
  ['田中（たなか）さんは 料理（りょうり）＿＿ 上手（じょうず）です。', 'Anh Tanaka nấu ăn giỏi.', ['が', 'を', 'で', 'に'], 0, '上手（じょうず） đi với が.'],
  ['「どうして 来（き）ませんでしたか。」「用事（ようじ）が ありました＿＿。」', 'Vì tôi có việc.', ['から', 'が', 'まで', 'と'], 0, 'Trả lời どうして bằng ～から.']
],
10: [
  ['田中（たなか）さんは 会議室（かいぎしつ）＿＿ います。', 'Anh Tanaka đang ở phòng họp.', ['に', 'で', 'を', 'へ'], 0, 'Nơi tồn tại + に + います.'],
  ['机（つくえ）の 上（うえ）に 鍵（かぎ）が ＿＿。', 'Trên bàn có chìa khóa.', ['あります', 'います', 'いきます', 'します'], 0, 'Đồ vật dùng あります.'],
  ['「本屋（ほんや）は どこに ありますか。」「銀行（ぎんこう）の ＿＿に あります。」', 'Ở cạnh ngân hàng.', ['隣（となり）', '中（なか）', '上（うえ）', '下（した）'], 0, '隣（となり） = bên cạnh.']
],
11: [
  ['「何人（なんにん） いますか。」「＿＿ います。」', 'Có 2 người.', ['二人（ふたり）', '二（ふた）つ', '二枚（にまい）', '二台（にだい）'], 0, 'Đếm người: 一人（ひとり）, 二人（ふたり）, 3人（さんにん）….'],
  ['車（くるま）が 2＿＿ あります。', 'Có 2 chiếc xe.', ['台（だい）', '枚（まい）', '人（にん）', 'つ'], 0, 'Máy móc, xe cộ đếm bằng 台（だい）.'],
  ['会社（かいしゃ）まで ＿＿ かかりますか。', 'Đến công ty mất bao lâu?', ['どのくらい', 'いくつ', '何人（なんにん）', 'どれ'], 0, 'Hỏi thời gian mất bao lâu: どのくらい.']
],
12: [
  ['昨日（きのう）は 雨（あめ）＿＿。', 'Hôm qua trời mưa.', ['でした', 'かったです', 'です', 'くなかったです'], 0, 'Quá khứ của danh từ: でした.'],
  ['天気（てんき）は ＿＿。', 'Thời tiết (đã) đẹp.', ['よかったです', 'いかったです', 'いいでした', 'よいでした'], 0, 'Quá khứ của いい là よかったです.'],
  ['日本料理（にほんりょうり）で 何（なに）が ＿＿ おいしいですか。', 'Trong các món Nhật, món nào ngon nhất?', ['いちばん', 'より', 'ほう', 'どちら'], 0, '～で いちばん ～ = nhất trong phạm vi.']
],
13: [
  ['何（なに）か 飲（の）み＿＿です。', 'Tôi muốn uống gì đó.', ['たい', 'ほしい', 'ます', 'ましょう'], 0, 'V (bỏ ます) + たいです.'],
  ['空港（くうこう）へ 友達（ともだち）を 迎（むか）え＿＿ 行（い）きます。', 'Tôi ra sân bay đón bạn.', ['に', 'で', 'を', 'と'], 0, 'Mục đích + に + 行（い）きます.'],
  ['冬休（ふゆやす）みは どこ＿＿ 行（い）きましたか。', 'Nghỉ đông anh có đi đâu không?', ['か', 'も', 'の', 'が'], 0, 'どこか = đâu đó.']
],
14: [
  ['「書（か）きます」→ thể て', '', ['書（か）いて', '書（か）って', '書（か）んで', '書（か）きて'], 0, 'Nhóm I: き → いて.'],
  ['「行（い）きます」→ thể て', '', ['行（い）って', '行（い）いて', '行（い）きて', '行（い）んで'], 0, '行（い）きます là ngoại lệ: 行（い）って.'],
  ['田中（たなか）さんは 今（いま） 電話（でんわ）を かけて ＿＿。', 'Anh Tanaka đang gọi điện thoại.', ['います', 'あります', 'ください', 'です'], 0, 'Vて います: đang diễn ra.']
],
15: [
  ['ハノイに 住（す）んで ＿＿。', 'Tôi sống ở Hà Nội.', ['います', 'あります', 'ください', 'です'], 0, 'Nơi ở dùng 住（す）んで います.'],
  ['「ここに 荷物（にもつ）を 置（お）いても いいですか。」「ええ、＿＿。」', 'Vâng, được ạ.', ['いいですよ', 'いけません', '知（し）りません', 'ください'], 0, 'Đồng ý khi được xin phép: ええ、いいですよ／どうぞ.'],
  ['姉（あね）は 結婚（けっこん）＿＿ います。', 'Chị tôi đã kết hôn.', ['して', 'した', 'する', 'し'], 0, 'Vて います chỉ trạng thái: 結婚（けっこん）して います.']
],
16: [
  ['朝（あさ） 起（お）き＿＿、シャワーを 浴（あ）びます。', 'Sáng dậy rồi tắm.', ['て', 'た', 'る', 'ない'], 0, 'Nối hành động theo thứ tự bằng thể て.'],
  ['田中（たなか）さんは 背（せ）＿＿ 高（たか）いです。', 'Anh Tanaka cao.', ['が', 'を', 'に', 'で'], 0, 'N1 は N2 が tính từ.'],
  ['会社（かいしゃ）まで ＿＿ 行（い）きますか。', 'Anh đến công ty bằng cách nào?', ['どうやって', 'どの', 'どれ', 'どなた'], 0, 'どうやって hỏi cách thức.']
],
17: [
  ['「食（た）べます」→ thể ない', '', ['食（た）べない', '食（た）べまない', '食（た）ばない', '食（た）べらない'], 0, 'Nhóm II: bỏ ます thêm ない.'],
  ['「来（き）ます」→ thể ない', '', ['こない', 'きない', 'くない', 'かない'], 0, 'Nhóm III: 来（き）ます → 来（こ）ない.'],
  ['明日（あした）は 来（こ）＿＿ いいです。', 'Mai không đến cũng được.', ['なくても', 'なければ', 'ないで', 'ない'], 0, 'Vなくても いいです = không ~ cũng được.']
],
18: [
  ['「来（き）ます」→ thể từ điển', '', ['くる', 'きる', 'こる', 'きす'], 0, 'Nhóm III: 来（き）ます → 来（く）る.'],
  ['趣味（しゅみ）は 写真（しゃしん）を 撮（と）る ＿＿です。', 'Sở thích của tôi là chụp ảnh.', ['こと', 'もの', 'ところ', 'とき'], 0, '趣味（しゅみ）は V (từ điển) ことです.'],
  ['会議（かいぎ）＿＿ まえに、資料（しりょう）を コピーします。', 'Trước cuộc họp, tôi photo tài liệu.', ['の', 'が', 'に', 'で'], 0, 'N の まえに.']
],
19: [
  ['「飲（の）みます」→ thể た', '', ['飲（の）んだ', '飲（の）った', '飲（の）みた', '飲（の）いた'], 0, 'Giống thể て: 飲（の）んで → 飲（の）んだ.'],
  ['日本語（にほんご）が 上手（じょうず）＿＿ なりました。', 'Tiếng Nhật đã giỏi lên.', ['に', 'く', 'な', 'で'], 0, 'Tính từ な + に なります.'],
  ['週末（しゅうまつ）は 掃除（そうじ）し＿＿、買（か）い物（もの）を したり します。', 'Cuối tuần tôi dọn dẹp, mua sắm…', ['たり', 'ない', 'ても', 'たら'], 0, 'Vたり、Vたり します: nêu vài hoạt động làm ví dụ.']
],
20: [
  ['「行（い）きました」→ thể thông thường', '', ['行（い）った', '行（い）いた', '行（い）きた', '行（い）くた'], 0, 'Quá khứ thông thường = thể た.'],
  ['「高（たか）くないです」→ thể thông thường', '', ['高（たか）くない', '高（たか）いない', '高（たか）くなかった', '高（たか）じゃない'], 0, 'Bỏ です: 高（たか）くない.'],
  ['「暇（ひま）でした」→ thể thông thường', '', ['暇（ひま）だった', '暇（ひま）かった', '暇（ひま）でした', '暇（ひま）だ'], 0, 'Tính từ な, danh từ: でした → だった.']
],
21: [
  ['日本（にほん）の 会社（かいしゃ）に ついて ＿＿ 思（おも）いますか。', 'Anh nghĩ thế nào về công ty Nhật?', ['どう', '何（なに）', 'どんな', 'どれ'], 0, 'Hỏi ý kiến: ～に ついて どう 思（おも）いますか.'],
  ['寝（ね）る まえに、「お休（やす）みなさい」＿＿ 言（い）います。', 'Trước khi ngủ, người ta nói "chúc ngủ ngon".', ['と', 'を', 'が', 'に'], 0, 'Trích dẫn: 「…」と 言（い）います.'],
  ['北海道（ほっかいどう）は 寒（さむ）かった＿＿？', 'Hôm đó ở Hokkaido lạnh, đúng không?', ['でしょう', 'だ', 'ましょう', 'ません'], 0, 'Xác nhận: ～でしょう？']
],
22: [
  ['これは 昨日（きのう） ＿＿ コートです。', 'Đây là áo khoác tôi mua hôm qua.', ['買（か）った', '買（か）いました', '買（か）います', '買（か）って'], 0, 'Trước danh từ dùng thể thông thường: 買（か）った.'],
  ['私（わたし）＿＿ 生（う）まれた 町（まち）は 小（ちい）さいです。', 'Thị trấn nơi tôi sinh ra nhỏ.', ['が', 'は', 'を', 'に'], 0, 'Chủ ngữ trong mệnh đề bổ nghĩa dùng が.'],
  ['友達（ともだち）と 映画（えいが）を 見（み）る ＿＿が あります。', 'Tôi có hẹn đi xem phim với bạn.', ['約束（やくそく）', '人（ひと）', '前（まえ）', '方（かた）'], 0, 'V (từ điển) 約束（やくそく）が あります.']
],
23: [
  ['子（こ）ども＿＿ とき、よく 川（かわ）で 泳（およ）ぎました。', 'Hồi nhỏ tôi hay bơi ở sông.', ['の', 'な', 'が', 'で'], 0, 'Danh từ + の + とき.'],
  ['右（みぎ）へ 曲（ま）がる＿＿、郵便局（ゆうびんきょく）が あります。', 'Rẽ phải thì có bưu điện.', ['と', 'たら', 'て', 'ても'], 0, 'Chỉ đường: V (từ điển) と、～.'],
  ['道（みち）が わから＿＿ とき、地図（ちず）を 見（み）ます。', 'Khi không biết đường, tôi xem bản đồ.', ['ない', 'なくて', 'ないで', 'なければ'], 0, 'Vない + とき.']
],
24: [
  ['私（わたし）は 友達（ともだち）に 写真（しゃしん）を 撮（と）って ＿＿。', 'Tôi chụp ảnh cho bạn.', ['あげました', 'くれました', 'ください', 'いました'], 0, 'Mình làm cho người khác: Vて あげます. (Nếu là bạn chụp cho mình thì nói 友達（ともだち）に 撮（と）って もらいました.)'],
  ['「だれが 手伝（てつだ）って くれましたか。」「田中（たなか）さん＿＿ 手伝（てつだ）って くれました。」', 'Anh Tanaka đã giúp tôi.', ['が', 'を', 'に', 'で'], 0, 'Trả lời câu hỏi だれが bằng が.'],
  ['田中（たなか）さんに 町（まち）を 案内（あんない）して ＿＿。とても 助（たす）かりました。', 'Tôi được anh Tanaka dẫn đi xem thị trấn. Đỡ cho tôi quá.', ['もらいました', 'くれました', 'あげました', 'いました'], 0, 'Người làm + に + Vて もらいます.']
],
25: [
  ['安（やす）＿＿、買（か）います。', 'Nếu rẻ thì tôi mua.', ['かったら', 'くても', 'いたら', 'いても'], 0, 'Tính từ い: bỏ い + かったら.'],
  ['暇（ひま）＿＿、手伝（てつだ）って ください。', 'Nếu rảnh thì giúp tôi với.', ['だったら', 'かったら', 'でも', 'くても'], 0, 'Tính từ な, danh từ: だったら.'],
  ['いくら 考（かんが）え＿＿、わかりません。', 'Nghĩ mãi vẫn không hiểu.', ['ても', 'たら', 'て', 'と'], 0, 'いくら ～ても = dù ~ bao nhiêu.']
]
};
Object.keys(QUIZ_ADD).forEach(l => QUIZ[l].push(...QUIZ_ADD[l]));

/* Kanji N5: [chữ, Hán Việt, âm On, âm Kun, nghĩa, bộ thủ, cách nhớ (gợi hình, không phải nguồn gốc chữ)] */
const KANJI = [
['日', 'NHẬT', 'ニチ・ジツ', 'ひ・か', 'mặt trời, ngày', '日（ひ）', 'Hình mặt trời tròn, giữa có một nét — mặt trời, ngày.'],
['一', 'NHẤT', 'イチ・イツ', 'ひと(つ)', 'một', '一（いち）', 'Một nét ngang là số một.'],
['二', 'NHỊ', 'ニ', 'ふた(つ)', 'hai', '二（に）', 'Hai nét ngang là số hai.'],
['三', 'TAM', 'サン', 'みっ(つ)', 'ba', '一（いち）', 'Ba nét ngang là số ba.'],
['四', 'TỨ', 'シ', 'よ・よん・よっ(つ)', 'bốn', '囗（くにがまえ）', 'Khung bốn cạnh, bên trong có hai nét — số bốn.'],
['五', 'NGŨ', 'ゴ', 'いつ(つ)', 'năm (số 5)', '二（に）', 'Hai nét ngang trên dưới, ở giữa đan chéo như chữ X — số năm.'],
['六', 'LỤC', 'ロク', 'むっ(つ)', 'sáu', '八（はち）', 'Mái nhà có hai chân đứng — số sáu.'],
['七', 'THẤT', 'シチ', 'なな(つ)', 'bảy', '一（いち）', 'Giống số 7 lộn ngược bị một nét ngang cắt qua.'],
['八', 'BÁT', 'ハチ', 'やっ(つ)', 'tám', '八（はち）', 'Hai nét tách ra hai bên — số tám.'],
['九', 'CỬU', 'キュウ・ク', 'ここの(つ)', 'chín', '乙（おつ）', 'Cánh tay uốn cong giống số 9.'],
['十', 'THẬP', 'ジュウ', 'とお', 'mười', '十（じゅう）', 'Nét ngang và nét dọc cắt nhau như dấu cộng — số mười.'],
['百', 'BÁCH', 'ヒャク', '—', 'một trăm', '白（しろ）', 'Một 一（いち） đặt trên chữ trắng 白（しろ） — một trăm.'],
['千', 'THIÊN', 'セン', 'ち', 'một nghìn', '十（じゅう）', 'Số mười 十（じゅう） có thêm nét phẩy phía trên — một nghìn.'],
['万', 'VẠN', 'マン・バン', 'よろず (hiếm dùng)', 'mười nghìn', '一（いち）', 'Nét ngang trên cùng với hai nét cong bên dưới — vạn (mười nghìn).'],
['円', 'VIÊN', 'エン', 'まる(い)', 'tròn; đồng yên', '冂（けいがまえ）', 'Đồng xu nằm trong khung — đồng yên, tròn.'],
['人', 'NHÂN', 'ジン・ニン', 'ひと', 'người', '人（ひと）', 'Hai nét như người đứng dang hai chân.'],
['大', 'ĐẠI', 'ダイ・タイ', 'おお(きい)', 'to, lớn', '大（だい）', 'Người 人（ひと） dang rộng hai tay — to lớn.'],
['小', 'TIỂU', 'ショウ', 'ちい(さい)・こ', 'nhỏ', '小（しょう）', 'Một nét giữa, hai chấm nhỏ hai bên — nhỏ.'],
['中', 'TRUNG', 'チュウ', 'なか', 'giữa, bên trong', '丨（ぼう）', 'Một nét xuyên qua chính giữa cái khung — ở giữa, bên trong.'],
['上', 'THƯỢNG', 'ジョウ', 'うえ・あ(がる)・のぼ(る)', 'trên', '一（いち）', 'Nét đứng chỉ lên phía trên vạch ngang — trên.'],
['下', 'HẠ', 'カ・ゲ', 'した・さ(がる)・お(りる)・お(ろす)・くだ(さる)', 'dưới', '一（いち）', 'Nét đứng chỉ xuống dưới vạch ngang — dưới.'],
['左', 'TẢ', 'サ', 'ひだり', 'bên trái', '工（たくみ）', 'Tay trái cầm thước thợ 工（こう） — bên trái.'],
['右', 'HỮU', 'ウ・ユウ', 'みぎ', 'bên phải', '口（くち）', 'Tay phải đưa đồ ăn lên miệng 口（くち） — bên phải.'],
['前', 'TIỀN', 'ゼン', 'まえ', 'trước', '刂（りっとう）', 'Con thuyền có con dao 刂（りっとう） rẽ nước đi phía trước — trước.'],
['後', 'HẬU', 'ゴ・コウ', 'うし(ろ)・あと・のち', 'sau', '彳（ぎょうにんべん）', 'Bước chân 彳（ぎょうにんべん） đi chậm nên bị bỏ lại phía sau — sau.'],
['外', 'NGOẠI', 'ガイ・ゲ', 'そと・ほか', 'bên ngoài', '夕（ゆうべ）', 'Buổi tối 夕（ゆうべ） ra ngoài xem bói 卜（ぼく） — bên ngoài.'],
['東', 'ĐÔNG', 'トウ', 'ひがし', 'phía đông', '木（き）', 'Mặt trời 日（ひ） mọc sau rặng cây 木（き） — phía đông.'],
['西', 'TÂY', 'セイ・サイ', 'にし', 'phía tây', '襾（にし）', 'Chim về tổ khi mặt trời lặn ở phía tây.'],
['南', 'NAM', 'ナン', 'みなみ', 'phía nam', '十（じゅう）', 'Cây cối sum suê dưới nắng ấm phương nam.'],
['北', 'BẮC', 'ホク', 'きた', 'phía bắc', '匕（さじ）', 'Hai người quay lưng vào nhau tránh gió lạnh phương bắc.'],
['月', 'NGUYỆT', 'ゲツ・ガツ', 'つき', 'mặt trăng, tháng', '月（つき）', 'Hình mặt trăng khuyết — mặt trăng, tháng.'],
['火', 'HỎA', 'カ', 'ひ', 'lửa', '火（ひ）', 'Ngọn lửa bốc lên, tàn lửa bắn hai bên.'],
['水', 'THỦY', 'スイ', 'みず', 'nước', '水（みず）', 'Dòng nước chảy giữa, tia nước bắn ra hai bên.'],
['木', 'MỘC', 'モク・ボク', 'き', 'cây, gỗ', '木（き）', 'Cái cây có thân, cành và rễ.'],
['金', 'KIM', 'キン・コン', 'かね', 'vàng, tiền, kim loại', '金（かね）', 'Dưới mái nhà là đất 土（つち） chứa hai hạt vàng — vàng, tiền.'],
['土', 'THỔ', 'ド・ト', 'つち', 'đất', '土（つち）', 'Mầm cây nhú lên khỏi mặt đất — đất.'],
['山', 'SƠN', 'サン', 'やま', 'núi', '山（やま）', 'Ba đỉnh núi.'],
['川', 'XUYÊN', 'セン', 'かわ', 'sông', '巛（かわ）', 'Ba dòng nước chảy song song — sông.'],
['天', 'THIÊN', 'テン', 'あめ・あま', 'trời', '大（だい）', 'Bầu trời 一（いち） ở trên đầu người lớn 大（だい） — trời.'],
['気', 'KHÍ', 'キ・ケ', '—', 'khí, tinh thần', '气（きがまえ）', 'Phần bao 气（きがまえ） là hơi bốc lên, bên trong là nét chéo giống メ. Chữ cũ 氣（き） có gạo 米（こめ） bên trong: hơi bốc lên từ nồi cơm — khí.'],
['雨', 'VŨ', 'ウ', 'あめ', 'mưa', '雨（あめ）', 'Bầu trời có mây, hạt mưa rơi xuống.'],
['電', 'ĐIỆN', 'デン', '—', 'điện', '雨（あめ）', 'Trời mưa 雨（あめ） kèm tia chớp — điện.'],
['年', 'NIÊN', 'ネン', 'とし', 'năm', '干（かん）', 'Người gánh lúa sau vụ gặt — mỗi vụ là một năm.'],
['時', 'THỜI', 'ジ', 'とき', 'giờ, thời gian', '日（ひ）', 'Mặt trời 日（ひ） và ngôi chùa 寺（てら） đánh chuông báo giờ — thời gian.'],
['間', 'GIAN', 'カン・ケン', 'あいだ・ま', 'khoảng giữa, thời gian', '門（もん）', 'Ánh mặt trời 日（ひ） lọt qua khe cửa 門（もん） — khoảng giữa.'],
['今', 'KIM', 'コン・キン', 'いま', 'bây giờ', '人（ひと）', 'Mái che phía trên, bên dưới là khoảnh khắc đang diễn ra — bây giờ.'],
['午', 'NGỌ', 'ゴ', '—', 'giờ ngọ, buổi trưa', '十（じゅう）', 'Hình cái chày giã đứng thẳng như mặt trời đứng bóng — buổi trưa.'],
['半', 'BÁN', 'ハン', 'なか(ば)', 'một nửa', '十（じゅう）', 'Nét dọc chia đôi vật ở giữa — một nửa.'],
['毎', 'MỖI', 'マイ', '—', 'mỗi', '毋（なかれ）', 'Người mẹ 母（はは） đội mũ đi làm mỗi ngày — mỗi.'],
['先', 'TIÊN', 'セン', 'さき', 'trước, đầu tiên', '儿（ひとあし）', 'Đôi chân 儿（ひとあし） bước lên phía trước — trước.'],
['生', 'SINH', 'セイ・ショウ', 'い(きる)・う(まれる)・なま', 'sống, sinh ra', '生（うまれる）', 'Mầm cây nhô lên khỏi mặt đất 土（つち） — sinh ra, sống.'],
['子', 'TỬ', 'シ・ス', 'こ', 'con, trẻ em', '子（こ）', 'Em bé quấn tã, hai tay dang ra.'],
['女', 'NỮ', 'ジョ・ニョ', 'おんな', 'phụ nữ', '女（おんな）', 'Người phụ nữ ngồi khoanh tay.'],
['男', 'NAM', 'ダン・ナン', 'おとこ', 'đàn ông', '田（た）', 'Ruộng 田（た） + sức lực 力（ちから） — người đàn ông làm ruộng.'],
['父', 'PHỤ', 'フ', 'ちち', 'bố', '父（ちち）', 'Hai bàn tay cầm rìu làm việc nặng — người bố.'],
['母', 'MẪU', 'ボ', 'はは', 'mẹ', '毋（なかれ）', 'Người phụ nữ với hai chấm tượng trưng bầu sữa — mẹ.'],
['友', 'HỮU', 'ユウ', 'とも', 'bạn', '又（また）', 'Hai bàn tay 又（また） nắm lấy nhau — bạn.'],
['名', 'DANH', 'メイ・ミョウ', 'な', 'tên', '口（くち）', 'Buổi tối 夕（ゆうべ） trời tối, phải dùng miệng 口（くち） gọi tên — tên.'],
['本', 'BẢN', 'ホン', 'もと', 'sách; gốc', '木（き）', 'Cây 木（き） thêm nét ngang ở gốc — gốc; cũng là sách.'],
['学', 'HỌC', 'ガク', 'まな(ぶ)', 'học', '子（こ）', 'Đứa trẻ 子（こ） ngồi dưới mái trường — học.'],
['校', 'HIỆU', 'コウ', '—', 'trường học', '木（き）', 'Cây 木（き） + giao 交（こう）: nơi mọi người gặp nhau dưới tán cây — trường.'],
['国', 'QUỐC', 'コク', 'くに', 'đất nước', '囗（くにがまえ）', 'Vòng thành 囗（くにがまえ） bảo vệ viên ngọc 玉（たま） — đất nước.'],
['語', 'NGỮ', 'ゴ', 'かた(る)', 'ngôn ngữ, lời', '言（ごんべん）', 'Lời nói 言（ごんべん） của tôi 吾（われ） — ngôn ngữ.'],
['高', 'CAO', 'コウ', 'たか(い)', 'cao; đắt', '高（たかい）', 'Tòa tháp nhiều tầng — cao.'],
['長', 'TRƯỜNG／TRƯỞNG', 'チョウ', 'なが(い)', 'dài; người đứng đầu', '長（ながい）', 'Ông già tóc dài — dài; người đứng đầu.'],
['白', 'BẠCH', 'ハク', 'しろ(い)', 'trắng', '白（しろ）', 'Mặt trời 日（ひ） có tia sáng phía trên — trắng.'],
['行', 'HÀNH／HÀNG', 'コウ・ギョウ', 'い(く)・おこな(う)', 'đi; tiến hành; hàng (dòng)', '行（ぎょう）', 'Hình ngã tư đường — đi.'],
['来', 'LAI', 'ライ', 'く(る)', 'đến', '木（き）', 'Cây lúa trĩu bông — mùa lúa đến; đến.'],
['出', 'XUẤT', 'シュツ', 'で(る)・だ(す)', 'ra; đưa ra, nộp', '凵（うけばこ）', 'Hai ngọn núi 山（やま） chồng lên nhau, mầm cây vươn ra — ra.'],
['入', 'NHẬP', 'ニュウ', 'い(る)・い(れる)・はい(る)', 'vào; cho vào', '入（いる）', 'Hai nét chụm lại như mũi tên đi vào trong — vào.'],
['見', 'KIẾN', 'ケン', 'み(る)', 'nhìn, xem', '見（みる）', 'Con mắt 目（め） đặt trên đôi chân 儿（ひとあし） — đi để xem.'],
['聞', 'VĂN', 'ブン・モン', 'き(く)', 'nghe; hỏi', '耳（みみ）', 'Tai 耳（みみ） ghé vào cửa 門（もん） — nghe.'],
['話', 'THOẠI', 'ワ', 'はな(す)・はなし', 'nói chuyện', '言（ごんべん）', 'Lời nói 言（ごんべん） phát ra từ cái lưỡi 舌（した） — nói chuyện.'],
['読', 'ĐỘC', 'ドク', 'よ(む)', 'đọc', '言（ごんべん）', 'Lời nói 言（ごんべん） + 売（う）る (bán): người bán hàng đọc to lời rao — đọc.'],
['書', 'THƯ', 'ショ', 'か(く)', 'viết', '曰（ひらび）', 'Bàn tay cầm bút 聿（ふでづくり） viết chữ — viết.'],
['食', 'THỰC', 'ショク', 'た(べる)', 'ăn', '食（しょく）', 'Dưới mái nhà, phần dưới trông gần giống chữ 良（よ）い (tốt): bát cơm ngon — ăn.'],
['休', 'HƯU', 'キュウ', 'やす(む)', 'nghỉ', '亻（にんべん）', 'Người 亻（にんべん） dựa vào gốc cây 木（き） — nghỉ.'],
['何', 'HÀ', 'カ', 'なに・なん', 'cái gì', '亻（にんべん）', 'Người 亻（にんべん） hỏi "cái gì có thể 可（か）?" — cái gì.'],
['車', 'XA', 'シャ', 'くるま', 'xe', '車（くるま）', 'Chiếc xe nhìn từ trên xuống: thân, trục và hai bánh.'],
['口', 'KHẨU', 'コウ・ク', 'くち', 'miệng; cửa', '口（くち）', 'Hình cái miệng mở — miệng; cũng chỉ cửa ra vào: 東口（ひがしぐち） = cửa Đông.'],
['目', 'MỤC', 'モク', 'め', 'mắt', '目（め）', 'Hình con mắt dựng đứng — mắt.'],
['耳', 'NHĨ', 'ジ', 'みみ', 'tai', '耳（みみ）', 'Hình cái tai — tai.'],
['手', 'THỦ', 'シュ', 'て', 'tay', '手（て）', 'Hình bàn tay với các ngón — tay.'],
['足', 'TÚC', 'ソク', 'あし・た(りる)', 'chân; đủ', '足（あし）', 'Đầu gối ở trên, bàn chân ở dưới — chân.'],
['立', 'LẬP', 'リツ', 'た(つ)・た(てる)', 'đứng; dựng', '立（たつ）', 'Người dang chân đứng trên mặt đất — đứng.'],
['会', 'HỘI', 'カイ・エ', 'あ(う)', 'gặp; hội', '人（ひとやね）', 'Mọi người 人（ひと） tụ lại dưới một mái — gặp gỡ, hội họp.'],
['社', 'XÃ', 'シャ', 'やしろ', 'công ty; đền thờ', '礻（しめすへん）', 'Bộ thần 礻（しめすへん） + đất 土（つち）: nơi thờ thần đất — đền; hay gặp trong 会社（かいしゃ） (công ty).'],
['店', 'ĐIẾM', 'テン', 'みせ', 'cửa hàng, quán', '广（まだれ）', 'Mái che 广（まだれ） với chỗ bày hàng bên dưới — cửa hàng.'],
['駅', 'DỊCH', 'エキ', '—', 'nhà ga', '馬（うまへん）', 'Bộ ngựa 馬（うまへん）: xưa là trạm đổi ngựa — nay là nhà ga.'],
['道', 'ĐẠO', 'ドウ', 'みち', 'con đường', '辶（しんにょう）', 'Cái đầu 首（くび） + bộ đi 辶（しんにょう）: cứ thế đi về phía trước — con đường.'],
['週', 'CHU', 'シュウ', '—', 'tuần', '辶（しんにょう）', 'Bộ đi 辶（しんにょう） + 周（しゅう） (một vòng): đi hết một vòng ngày — một tuần.'],
['分', 'PHÂN', 'ブン・フン・ブ', 'わ(かる)・わ(ける)', 'phút; phần; hiểu', '刀（かたな）', 'Con dao 刀（かたな） chia đôi 八（はち） — chia, phần, phút. わ(かる) = hiểu (tách bạch được).'],
['空', 'KHÔNG', 'クウ', 'そら・あ(く)・から', 'bầu trời; trống', '穴（あなかんむり）', 'Cái hang 穴（あなかんむり） + 工（こう）: khoảng trống rộng — bầu trời, trống rỗng.'],
['花', 'HOA', 'カ', 'はな', 'hoa', '艹（くさかんむり）', 'Cỏ 艹（くさかんむり） + 化（か） (biến đổi): cây cỏ biến thành hoa.'],
['魚', 'NGƯ', 'ギョ', 'さかな・うお', 'cá', '魚（うお）', 'Đầu ở trên, thân có vảy ở giữa, đuôi bốn chấm ở dưới — con cá.'],
['言', 'NGÔN', 'ゲン・ゴン', 'い(う)・こと', 'nói; lời', '言（げん）', 'Cái miệng 口（くち） với những nét lời nói thoát ra phía trên — nói.'],
['飲', 'ẨM', 'イン', 'の(む)', 'uống', '飠（しょくへん）', 'Bộ ăn 飠（しょくへん） + 欠（あくび） (há miệng): há miệng ra uống.'],
['買', 'MÃI', 'バイ', 'か(う)', 'mua', '貝（かい）', 'Cái lưới ở trên + vỏ sò 貝（かい） (tiền thời xưa): bỏ tiền ra lấy hàng — mua.'],
['安', 'AN', 'アン', 'やす(い)', 'rẻ; yên ổn', '宀（うかんむり）', 'Người phụ nữ 女（おんな） ngồi dưới mái nhà 宀（うかんむり） — yên ổn. Nghĩa hay dùng: 安（やす）い = rẻ.'],
['新', 'TÂN', 'シン', 'あたら(しい)', 'mới', '斤（おのづくり）', 'Đứng 立（た）つ cạnh cây 木（き）, dùng rìu 斤（おの） đẽo — gỗ mới đẽo; mới.'],
['古', 'CỔ', 'コ', 'ふる(い)', 'cũ', '口（くち）', 'Mười 十（じゅう） cái miệng 口（くち） truyền lại qua nhiều đời — cũ, cổ.'],
['多', 'ĐA', 'タ', 'おお(い)', 'nhiều', '夕（ゆうべ）', 'Hai buổi tối 夕（ゆう） chồng lên nhau — nhiều.'],
['少', 'THIỂU', 'ショウ', 'すく(ない)・すこ(し)', 'ít', '小（しょう）', 'Chữ nhỏ 小（しょう） thêm một nét phẩy cắt bớt — ít.']
];
/* Ví dụ bổ sung cho các chữ chưa có trong kho từ vựng bài 1–25 */
const KEXTRA = {
  '口': [['口（くち）', 'miệng'], ['東口（ひがしぐち）', 'cửa Đông (nhà ga)'], ['入（い）り口（ぐち）', 'lối vào']],
  '耳': [['耳（みみ）', 'tai']],
  '二': [['二（ふた）つ', 'hai cái'], ['二日（ふつか）', 'ngày mùng 2; 2 ngày']],
  '父': [['お父（とう）さん', 'bố (của người khác; gọi bố mình)'], ['父（ちち）', 'bố tôi (khi nói với người ngoài)']],
  '母': [['お母（かあ）さん', 'mẹ (của người khác; gọi mẹ mình)'], ['母（はは）', 'mẹ tôi (khi nói với người ngoài)']],
  '四': [['四（よっ）つ', 'bốn cái'], ['四月（しがつ）', 'tháng Tư']],
  '五': [['五（いつ）つ', 'năm cái'], ['五月（ごがつ）', 'tháng Năm']],
  '六': [['六（むっ）つ', 'sáu cái'], ['六時（ろくじ）', '6 giờ'], ['六日（むいか）', 'ngày mùng 6; 6 ngày']],
  '七': [['七（なな）つ', 'bảy cái'], ['七時（しちじ）', '7 giờ']],
  '八': [['八（やっ）つ', 'tám cái'], ['八時（はちじ）', '8 giờ'], ['八日（ようか）', 'ngày mùng 8; 8 ngày']],
  '九': [['九（ここの）つ', 'chín cái'], ['九時（くじ）', '9 giờ']],
  '十': [['十（とお）', 'mười cái'], ['十時（じゅうじ）', '10 giờ']],
  '東': [['東京（とうきょう）', 'Tokyo'], ['東口（ひがしぐち）', 'cửa Đông (nhà ga)']],
  '西': [['西口（にしぐち）', 'cửa Tây (nhà ga)'], ['関西（かんさい）', 'vùng Kansai']],
  '南': [['南口（みなみぐち）', 'cửa Nam (nhà ga)']],
  '北': [['北口（きたぐち）', 'cửa Bắc (nhà ga)'], ['北海道（ほっかいどう）', 'Hokkaido']],
  '山': [['山（やま）', 'núi'], ['富士山（ふじさん）', 'núi Phú Sĩ']],
  '白': [['白（しろ）い', 'màu trắng'], ['白（しろ）い シャツ', 'áo sơ mi trắng']]
};

/* Thứ tự nét từ KanjiVG (© Ulrich Apel, giấy phép CC BY-SA 3.0, kanjivg.tagaini.net) */
const KVG = {"日":{"p":["M31.5,24.5c1.12,1.12,1.74,2.75,1.74,4.75c0,1.6-0.16,38.11-0.09,53.5c0.02,3.82,0.05,6.35,0.09,6.75","M33.48,26c0.8-0.05,37.67-3.01,40.77-3.25c3.19-0.25,5,1.75,5,4.25c0,4-0.22,40.84-0.23,56c0,3.48,0,5.72,0,6","M34.22,55.25c7.78-0.5,35.9-2.5,44.06-2.75","M34.23,86.5c10.52-0.75,34.15-2.12,43.81-2.25"],"n":[[25.25,32.63],[34.5,22.5],[37.5,51.5],[37.5,83.5]]},"一":{"p":["M11,54.25c3.19,0.62,6.25,0.75,9.73,0.5c20.64-1.5,50.39-5.12,68.58-5.24c3.6-0.02,5.77,0.24,7.57,0.49"],"n":[[4.25,54.13]]},"二":{"p":["M25.25,32.4c1.77,0.37,4.78,0.56,6.55,0.37c10.82-1.15,28.82-3.4,41.24-3.76c2.95-0.09,4.73,0.18,6.21,0.36","M12,80.75c2.37,0.5,6.73,0.67,9.09,0.5c23.79-1.75,45.04-4.12,67.49-4.74c3.95-0.11,6.32,0.24,8.3,0.49"],"n":[[17.5,33.13],[3.5,81.5]]},"三":{"p":["M27.5,23.65c3.09,0.73,6.29,0.36,9.4,0.06c10.2-1,27-2.94,38.97-3.57c3.06-0.16,6.09-0.2,9.14,0.23","M28.75,55.14c3.13,0.76,6.46,0.43,9.64,0.2c10.03-0.72,23.97-2.63,34.73-3.12c2.7-0.12,5.45-0.16,8.13,0.3","M13,87.83c3.94,1.01,7.72,0.96,11.75,0.72c18.41-1.07,41.27-3.39,61.12-4.07c3.63-0.13,7.2-0.1,10.75,0.78"],"n":[[18.0,25.78],[18.75,57.13],[3.75,91.63]]},"四":{"p":["M14.5,31.48c1.51,1.51,2.25,3.27,2.53,5.2c1.14,7.9,2.61,25.18,4.39,40.83c0.29,2.55,0.34,3.81,0.64,6.24","M17.85,34.04c21.65-1.92,51.52-3.92,67.82-4.3c4.85-0.11,6.31,2.62,6.04,5.38c-0.9,9.02-4.17,28.29-6.41,39.62c-0.49,2.49-0.94,4.6-1.3,6.13","M40.5,36c0.08,0.64,0.12,1.65-0.16,2.57c-2.22,7.3-5.1,14.55-13.35,22.68","M59.75,34.25c0.8,1.05,1.44,2.29,1.49,3.92c0.11,3.62,0.05,7.05,0.05,9.89c0,6.94,0.71,7.54,9.47,7.54c4.99,0,8.86-0.72,10.25-1.72","M22.73,79.32c13.77-0.57,43.64-1.8,61.18-2.08"],"n":[[8.75,40.63],[20.75,29.13],[31.25,41.63],[52.25,40.13],[27.25,75.63]]},"五":{"p":["M31.75,23.15c2.8,0.67,5.54,0.42,8.36,0.12c9.3-0.99,22.18-2.4,34.14-3.21c2.49-0.17,5.04-0.33,7.5,0.2","M55.75,25.25c0.62,1.25,1.02,3.01,0.5,5c-3.12,11.88-14,44.12-19.75,59","M25.5,55.25c2.07,1.24,4.73,1.03,7,0.81c15.49-1.45,29.89-3.03,42.25-4.06c3-0.25,4.25,1.75,3.5,3.75c-2.24,5.96-6,20.75-7.75,31.5","M11.25,90.5c3.04,0.81,6.52,0.63,9.63,0.41c15.71-1.1,43.9-2.8,67.75-3.8c3.41-0.14,6.9-0.4,10.25,0.39"],"n":[[24.5,24.13],[47.5,33.5],[18.5,57.5],[3.5,91.5]]},"六":{"p":["M51.87,17.5c1.78,1.78,2.71,3.48,2.71,6.5c0,6.46,0.12,9.16,0.12,14.35","M13.5,42.13c3.27,0.74,7.11,0.89,9.93,0.64c21.56-1.9,41.78-5.02,61.41-5.47c4.8-0.11,7.49,0.31,11.06,1.07","M38.11,58.6c0.51,1.37,0.42,3.67-0.49,5.29C33.38,71.38,24,82.38,15.41,88.75","M70.16,59.92c9.96,8.61,18.18,18.54,23.16,28.99"],"n":[[42.25,17.63],[5.5,43.63],[27.5,58.63],[60.5,58.63]]},"七":{"p":["M15.5,51.75c1.82,0.5,4.38,0.88,6.96,0.5c16.91-2.45,50.92-8.12,64.44-8.74c3.02-0.14,4.84,0.24,6.35,0.49","M43,20c1.38,1.38,2.15,3.25,2.15,5.26C45.15,29.5,45,71.84,45,76c0,10.5,2.25,12.25,20.25,12.25c18.75,0,20-3.75,20-2.75"],"n":[[8.5,53.5],[34.5,19.63]]},"八":{"p":["M37.22,45c0.28,1.5,0.2,3.21-0.86,5.48c-4.23,9.02-11.48,20.4-24.1,32.02","M48,27.25c9.38,0.25,21.12,30,37.27,45.72c3.79,3.69,6.73,5.66,9.98,7.03"],"n":[[27.75,42.13],[51.75,22.63]]},"九":{"p":["M41.88,14.38c1,1.38,1.5,3.25,1.5,5.12c0,40.13-9.12,57.5-28.5,68.75","M13.5,45.75c2.88,0.85,5.78,0.05,8.58-0.66c8.47-2.14,39.88-9.79,40.92-9.84c2.5-0.12,4.75,0.5,4.25,4.75c-0.5,4.25-5.5,20.75-7,32.5c-2.23,17.46,2,19.37,18.21,19.37c13.79,0,19.01-1.07,19.27-10.12"],"n":[[32.5,14.5],[5.5,46.63]]},"十":{"p":["M11.88,50.98c3.18,0.89,6.62,0.61,9.87,0.35c19.92-1.58,45.23-4.76,63.38-5.82c3.85-0.23,7.23-0.07,11,0.56","M52.22,11.63c1.4,1.4,2.2,3.96,2.2,6.26c0,1.13-0.03,51.22-0.19,73.41c-0.03,3.96-0.06,6.83-0.08,8.08"],"n":[[5.5,52.5],[42.75,12.5]]},"百":{"p":["M16.13,20.23c2.22,0.54,6.29,0.75,8.51,0.54c21.49-2.02,41.86-4.39,59.22-4.98c3.7-0.12,5.92,0.26,7.77,0.53","M52.31,21.75c0.19,1.38,0.19,2.5-0.38,3.93c-1.65,4.19-4.81,9.19-8.66,14.68","M30.75,42.82c0.96,0.96,1.64,2.45,1.72,4.19c0.41,8.74,0.96,32.92,1.18,43.74c0.05,2.48,0.08,4.12,0.1,4.5","M33.55,44.8c10.35-1.37,35.73-4.38,38.78-4.59c3.15-0.22,4.92,1.17,4.92,4.24c0,4.48-0.68,32-0.92,44.06c-0.06,3.02-0.1,5.05-0.11,5.48","M34.14,66.95c10.24-1.08,32.11-3.2,41.44-3.57","M34.97,92.87c8.78-0.87,30.53-2.12,40.06-2.39"],"n":[[8.25,21.5],[42.5,28.63],[23.5,51.5],[33.5,41.5],[37.5,63.1],[37.5,89.5]]},"千":{"p":["M70.38,10.17c-0.13,1.58-0.83,2.64-2.17,3.67c-5.71,4.41-21.46,11.91-41.57,16.82","M12.13,50.83c3.36,0.94,7.21,0.75,10.63,0.49c17.76-1.34,37.63-4.16,66.24-4.94c3.08-0.08,6.08-0.14,9.13,0.38","M54.56,25.25c1.03,1.03,2.01,3,2.01,5.18c0,0.9-0.07,46.38-0.19,63.58c-0.02,2.93-0.04,5.04-0.06,5.99"],"n":[[61.75,8.13],[5.25,52.63],[48.5,35.5]]},"万":{"p":["M14.38,24.73c2.3,0.54,6.52,0.78,8.81,0.54c21.57-2.27,44.44-5.64,64.9-5.98c3.83-0.06,6.12,0.26,8.04,0.53","M51,41.5c1.45,0.7,3.19,1.43,5.19,1.74c7.31,1.14,17.05,1.94,22.64,1.5c4.64-0.37,6.38,1.08,5.17,4.73C77.88,68,72.75,78.75,63.87,90.4c-7.6,9.97-10.12,3.22-12.62,0.2","M51.75,25.5c0.5,2,0.22,3.78-0.21,5.89C48.95,43.8,34.75,73.38,13.56,87.97"],"n":[[7.5,26.5],[57.5,41.5],[43.5,33.5]]},"円":{"p":["M21.75,19.8c0.91,0.91,1.47,3.23,1.5,5.45c0.2,13.9,0.03,47.69,0.03,62.5c0,2-0.03,4.99-0.03,6","M24.06,21.56c15.07-1.68,49.46-5.58,57.92-6.31c2.9-0.25,4.78,1.88,4.78,4.27c0,13.48,0,53.21,0,67.48c0,9.75-4.25,6.5-8.5,1.5","M52.25,20.75c0.88,0.88,1.5,2,1.5,3.71c0,6.76,0,27.54,0,31.04","M24.75,59.75c14.62-1.75,43-4.25,60.5-5.25"],"n":[[16.5,28.63],[24.75,17.5],[45.5,29.5],[28.5,56.5]]},"人":{"p":["M54.5,20c0.37,2.12,0.23,4.03-0.22,6.27C51.68,39.48,38.25,72.25,16.5,87.25","M46,54.25c6.12,6,25.51,22.24,35.52,29.72c3.66,2.73,6.94,4.64,11.48,5.53"],"n":[[45.5,19.5],[52.5,55.63]]},"大":{"p":["M19.38,48.25c1.49,0.51,5.03,0.89,7.6,0.49C41.12,46.5,63,43,77.19,42.44c2.7-0.11,4.87-0.06,7.31,0.33","M49.5,18c0.88,2.12,1.03,4.16,0.99,6.32C50,57,37.75,81.12,18,91.75","M49.5,46c9,10.5,28.5,36.25,37.49,43.28c3.06,2.39,5.62,3.75,7.01,3.97"],"n":[[12.75,49.63],[40.5,18.5],[61.5,55.63]]},"小":{"p":["M54.71,18.37c1.4,1.4,2.26,3.13,2.26,5.77c0,14.56-0.26,54.91-0.26,59.87c0,11.25-7.21,1.5-8.71,0.25","M31.95,47.68c0.17,0.82,0.1,1.72-0.34,2.9C29.5,56.38,24.38,66.25,16.75,73","M80.96,47.12C86.62,52,95.25,64.62,97,72"],"n":[[45.5,16.13],[31.0,43.28],[72.5,43.28]]},"中":{"p":["M19.89,36.87c1,1,1.74,2.25,2.01,3.65c1.13,5.71,2.58,13.06,4.17,22.97c0.27,1.68,0.55,4.43,0.83,6.26","M23.33,39.51C37.12,37.62,70.88,34,84,33.24c4.38-0.25,6,1.14,5.12,4.42c-1.53,5.7-5.61,20.18-6.12,22.09","M27.74,64.84C40.12,63.62,61.86,62.2,79,60.77c2.36-0.2,5.75-0.27,7.25-0.27","M52.5,11.5c1.44,1.44,2.25,3.5,2.25,5.06c0,0.9,0.06,56.6-0.15,76.69c-0.03,3.3-0.07,5.6-0.1,6.5"],"n":[[14.5,45.13],[24.5,35.5],[30.5,60.75],[43.5,12.5]]},"上":{"p":["M52.31,15.88c1.15,1.15,2.01,3.12,2.01,5.12c0,0.82-0.22,63.62-0.25,64.63","M58,44.75c7-0.62,14.25-2.5,17.75-3c1.38-0.2,3.5-0.38,4.75,0","M13.38,88.28c3.6,1.15,7.45,0.62,11.13,0.34c16.23-1.23,41.16-2.66,60.24-2.92c3.65-0.05,7.47-0.32,11,0.82"],"n":[[43.5,16.28],[60.25,41.5],[5.5,88.5]]},"下":{"p":["M13.25,22.5c0.94,0.23,5.18,0.96,7.74,0.75c17.87-1.5,46.54-4.75,66.38-4.75c2.92,0,6.42,0.75,7.88,1.25","M52.97,23.25c0.93,1.07,1.56,2.75,1.56,5.3c0,8.65-0.2,39.42-0.27,57.2c-0.02,3.86-0.02,5.89-0.02,8.25","M67.83,37.17C72.75,39.5,79.88,47.62,82,52.12"],"n":[[6.5,22.63],[46.75,33.13],[62.5,32.13]]},"左":{"p":["M20.75,40.17c2.95,0.49,5.68,0.29,8.64-0.05c14.5-1.68,29.75-4.47,47.22-5.96c2.83-0.24,5.87-0.58,8.64,0.26","M55.48,12.5c0.27,1.57,0.21,4.18-0.29,5.93C46.59,48.64,32.07,74.14,11.25,91","M43.25,64.59c1.25,0.29,2.38,0.29,3.86,0.17c4.86-0.37,17.91-2.17,26.92-3.77c1.88-0.33,3.97-0.5,5.97-0.11","M58.54,66.75c1.04,1.04,1.91,2.62,1.91,4.03c0,6.84,0.04,13.22,0.04,18.72","M28.5,92.25c2.76,0.84,5.92,0.51,8.75,0.34c14.54-0.9,32.08-2.65,48.13-3.26c3.25-0.12,6.38-0.17,9.49,0.93"],"n":[[10.5,40.5],[44.5,13.5],[45.5,61.5],[51.5,74.5],[28.5,89.13]]},"右":{"p":["M53.5,21.5c0.62,1.12,0.69,2.23,0.25,4C49.62,42,39.5,61,25.25,74.25","M13,42.15c1.9,0.56,5.9,0.52,7.79,0.34c23.41-2.24,49.76-5.74,67.67-6.3c3.24-0.1,6.45,0.31,9.17,0.81","M41.75,66.5c0.75,0.75,1.35,1.93,1.54,2.95c0.94,5,2.38,16.66,3.07,22.76c0.24,2.15,0.39,2.8,0.39,3.54","M43.25,68c5.25-0.5,29.75-3.25,37-3.75c1.75-0.12,3.24,1.52,3,2.75c-1,5.12-3.38,18-4.5,23.25","M47,93.25c5.79-0.2,19.51-1.58,28.25-2.23c2.21-0.17,4.18-0.27,5.75-0.27"],"n":[[47.0,20.0],[8.25,40.0],[37.25,78.63],[45.75,64.5],[51.75,89.43]]},"前":{"p":["M33.5,14.5c3.34,2.07,8.64,8.5,9.48,11.72","M72.67,12c0.26,1.14,0.07,2.23-0.52,3.19c-2.12,3.41-6.02,8.65-8.6,11.31","M13.38,33.24c2.63,0.72,7.46,0.94,10.08,0.72c21.67-1.83,39.8-3.58,62.68-4.61c4.37-0.2,7.01,0.34,9.2,0.7","M24.65,45.46c1.1,1.29,1.63,2.92,1.63,4.17c0,3.05,0.1,28.65,0.08,40.62c0,3.23-0.03,5.46-0.1,6","M27.01,46.8c2.3-0.41,13.37-2.3,17.2-2.9c2.2-0.34,3.51,1.1,3.51,3.24c0,1.02-0.16,30.82-0.16,44.63c0,5.48-3.79,2.98-5.93,0.53","M27.65,60.01c5.72-0.76,13.63-1.81,18.59-2.32","M27.57,73.47c4.41-0.51,13.3-1.54,18.4-1.89","M62.27,47.58c1.2,1.2,1.76,2.67,1.76,4.58c0,8.93-0.01,15.1-0.09,18.59c-0.04,1.49-0.09,2.76-0.16,4.05","M78.85,39.25c1.26,1.26,2.01,2.88,2.01,5.02c0,14.56-0.01,42.91-0.01,47.87c0,8.62-5.96,1-7.46-0.25"],"n":[[26.25,13.5],[63.5,10.5],[6.5,34.5],[18.5,52.63],[27.5,44.5],[29.5,57.13],[29.5,72.5],[56.25,45.5],[70.5,42.5]]},"後":{"p":["M34.25,18.38c0,1.3-0.24,2.26-0.93,3.05c-3.57,4.07-8.94,8.7-15.91,13.39","M38.75,36.62c0.14,1.32-0.42,2.67-1.13,3.79c-3.45,5.4-11.43,14.17-22.37,22.71","M28.4,54.36c0.81,0.81,1.38,2.02,1.38,3.28c0,0.68,0.03,25.57-0.07,35.86c-0.02,1.74-0.04,3.05-0.05,3.75","M61.16,12.62c0.29,1.07,0.21,2.43-0.39,3.54c-2.52,4.6-6.1,9.01-9.88,12.93c-1.01,1.05-1.26,2.17,0,2.68c2.96,1.19,6.3,3.11,8.88,5.07","M76.35,20.12c0.27,1.25-0.3,2.56-1,3.31c-7.6,8.19-16.6,16.57-26.61,25.32c-1.25,1.1-0.74,1.76,0.74,1.41C55.72,48.69,74.5,44.4,82.5,43","M77.88,36.25c3.66,2.21,9.46,9.07,10.38,12.5","M57.75,53c0.09,1.13,0.02,2.27-0.4,3.33c-2.2,5.51-7.08,13.22-15.6,20.92","M59.31,59.82c1.17,0.13,2.31,0.02,3.29-0.09c2.65-0.29,9.84-1.39,13.62-2.29c2.59-0.62,3.24,0.68,2.67,2.4C75.25,70.75,59.25,88.88,43.02,96.5","M54.75,67.5c2.52,0,19.5,15.75,31.17,24.23c2.31,1.68,4.74,3.38,7.58,4.01"],"n":[[26.5,18.5],[30.5,39.5],[23.25,66.5],[52.5,14.5],[68.5,21.5],[78.5,34.63],[49.5,60.5],[63.5,56.5],[53.25,76.63]]},"外":{"p":["M35.44,15.75c0.53,1.77,0.62,3.56,0.13,5.33C33.25,29.5,26.75,44.75,16.5,55","M36.72,28.81c1.47,0.25,3.12,0.16,4.56-0.14c3.52-0.72,5.83-1.04,9.45-2.2c3.61-1.17,4.39,1.7,3.77,3.54c-5.46,16.06-22.18,50.32-39.75,58.5","M27.5,47c3.71,1.68,9.57,6.89,10.5,9.5","M65.56,12.13c1.09,1.09,1.76,2.87,1.76,5.25c0,0.78-0.07,54.62-0.19,73.62c-0.02,3.16-0.04,5.33-0.06,6.13","M71.5,42.5c7.85,3.75,20.29,15.42,22.25,21.25"],"n":[[27.75,13.63],[42.75,24.13],[33.75,46.63],[57.5,11.5],[74.25,40.63]]},"東":{"p":["M30.63,25.23c2.36,0.62,4.86,0.47,7.25,0.22c8.24-0.86,22.7-2.7,32.4-3.57c2.38-0.21,4.51-0.14,6.85,0.22","M26.77,37.86c1.03,1.03,1.78,2.05,2.07,3.44c0.86,4.14,3.61,16.02,4.97,21.91c0.43,1.87,0.72,3.14,0.76,3.36","M29.55,39.31c14.7-2.12,34.45-4.37,48.18-5.5c2.89-0.24,4.02,2.01,3.49,4.2c-1.33,5.48-2.84,12.21-5.27,19.87c-0.52,1.65-1.08,3.3-1.7,4.94","M32.25,51.07c8.12-0.88,37.75-4.12,45.57-4.4","M35.76,63.99c8.99-1.05,28.37-2.68,38.3-3.23","M51.25,12.32c1.5,1.5,2.25,3.5,2.25,5.25c0,4.5,0.06,55.21-0.14,75.75c-0.04,3.7-0.07,5.29-0.11,6.25","M51.62,63.94c-0.24,1.91-0.81,2.76-1.27,3.45c-6.59,9.83-20.19,21.12-31.6,26.42","M55,64.44c7.5,7.2,21.77,17.49,29.78,22.16c2.81,1.64,6.1,3.51,9.34,4.09"],"n":[[23.25,21.7],[17.25,45.7],[30.75,36.7],[35.25,48.7],[38.25,60.7],[45.75,6.7],[33.75,78.7],[71.25,74.2]]},"西":{"p":["M20.63,24.22c2.31,0.34,6.05,0.3,8.35,0.09c15.15-1.43,36.18-3.38,49.83-4.02c3.84-0.18,6.66-0.09,8.58,0.08","M18.25,48.63c1.25,1.25,2.14,3.42,2.33,4.49c1.25,6.77,3.24,20.18,5.12,33.35c0.27,1.87,0.53,3.72,0.77,5.53","M20.75,50.26c17.77-1.6,53.73-5.05,63.68-5.27c4.51-0.1,7.27,2.79,6.55,6.54c-1.6,8.35-4.1,21.97-6.49,32.97c-0.36,1.68-0.61,2.5-1.13,4.6","M42.75,26.75c0.5,1.25,0.81,3.99,0.85,5.73C43.98,48.84,42,64.5,30.64,73.77","M60.6,24.46c0.94,1.12,1.74,2.94,1.74,4.67c0,13.33-0.45,21.61-0.45,27.37c0,10.25,0.62,11.14,11.36,11.14c6.38,0,8.94-0.54,10.55-1.53","M27.34,88.55C40.75,88,66.69,86.2,83,85.97"],"n":[[13.5,25.63],[9.5,55.63],[20.5,46.5],[35.5,33.5],[54.5,33.5],[30.5,85.5]]},"南":{"p":["M27.38,28.25c1.82,0.38,4.2,0.45,7.22,0.2c11.52-0.95,28.37-3.2,40.58-3.7c3.03-0.12,4.92-0.23,6.82,0","M52.35,10.75c0.95,0.95,1.55,2.86,1.55,3.96c0,7.3,0,19.47,0,28.54","M20.25,45.75c1.25,1.25,1.89,2.74,2,5c0.19,4.06,0.83,27.03,1.12,37.99c0.08,3.23,0.13,5.48,0.13,6.01","M22.78,47.6c16.31-1.76,59.32-6.35,60.97-6.35c5,0,6.25,1.62,6.25,6.75c0,5.25-0.25,37.3-0.25,43.05c0,7.7-3.5,6.45-9.5,0.95","M38.5,49.38c2.58,1.74,6.66,7.14,7.31,9.84","M66.25,45.5c0.05,0.89-0.07,1.75-0.37,2.59c-0.8,2.73-2.75,6.92-5.26,9.66","M34.78,61.67c1.81,0.39,4.55,0.55,6.36,0.39c9.11-0.8,18.63-1.54,27.63-2.39c2.99-0.28,4.83-0.32,6.33-0.12","M33.13,74.19c1.81,0.49,4.55,0.83,6.38,0.74c10.73-0.56,22.66-1.94,31.04-2.66c3-0.26,4.82-0.02,6.33,0.23","M53.5,62.5c0.75,0.75,1,2.14,0.99,3.5c-0.04,6.22-0.15,18.46-0.21,25.26c-0.02,2.19-0.03,3.81-0.03,4.49"],"n":[[20.5,29.5],[44.0,11.63],[14.5,57.5],[23.5,44.5],[32.5,55.5],[56.25,52.5],[28.5,63.5],[27.5,71.5],[47.5,70.5]]},"北":{"p":["M13.25,48.75c2.61,0.5,3.52,0.51,6.12,0.25c3.76-0.38,14.13-3.38,17.63-3.75","M37.25,21.5c1.19,1.19,2,3.25,2,4.75c0,1,0.25,48,0.25,50.75","M12.75,88.75c1.88,1.12,4.29,0.87,6.5-0.25C32.5,81.75,36.5,80,43.5,76.25","M90.25,33c-0.25,1.75-1.13,3.26-2.19,4.07C82.12,41.62,73.75,46.5,65,49.75","M60.37,19.5c1.38,1.5,1.91,3.25,1.91,5.3c0,1.12-0.28,33.71-0.28,47.7c0,14,2,15.75,17.25,15.75c15.5,0,16.5-1.5,16.5-12.49"],"n":[[7.5,51.5],[27.75,22.5],[3.5,90.5],[81.5,32.5],[52.5,20.5]]},"月":{"p":["M34.25,16.25c1,1,1.48,2.38,1.5,4c0.38,33.62,2.38,59.38-11,73.25","M36.25,19c4.12-0.62,31.49-4.78,33.25-5c4-0.5,5.5,1.12,5.5,4.75c0,2.76-0.5,49.25-0.5,69.5c0,13-6.25,4-8.75,1.75","M37.25,38c10.25-1.5,27.25-3.75,36.25-4.5","M37,58.25c8.75-1.12,27-3.5,36.25-4"],"n":[[27.5,23.43],[37.5,15.5],[40.0,33.5],[40.0,54.5]]},"火":{"p":["M24.25,34c3.27,3.33,8.5,13,9.5,17.75","M83,27.25c0.5,1.38,0.22,2.74-0.5,4.25c-2.38,5-7.5,12.12-12.75,17.25","M52.5,14.25c1,1.25,1.5,3.12,1.5,5C54,69,39.62,80,21,91.5","M52.75,50c12.49,14.06,25.01,28.42,33.62,36.13c2.7,2.42,4.9,4.02,8.38,4.87"],"n":[[16.5,32.5],[74.5,26.5],[41.5,14.5],[55.25,67.13]]},"水":{"p":["M52.77,15.08c1.08,1.08,1.67,2.49,1.76,5.52c0.4,14.55-0.26,62.16-0.26,67.12c0,9.78-7.52,0.03-9.02-1.22","M17.5,45.75c1.75,0.62,3.73,0.43,5.25,0C25.88,44.88,36.09,41,38.59,40s4.47,1.24,3.75,3.5C39,54,28.25,69,19,74.75","M81.22,27.5c-0.22,1.25-0.72,2.25-1.52,2.97c-5.64,5.1-12.45,9.78-22.45,13.78","M57,46c8.82,10.73,19.23,21.46,28.42,27.42c2.16,1.4,4.52,3,7.08,3.58"],"n":[[43.75,15.38],[10.25,47.28],[83.75,24.28],[64.0,51.03]]},"木":{"p":["M19.5,39.86c2.45,0.57,5.23,0.8,8.04,0.57C40.75,39.38,63,36.5,79.78,36.15c2.8-0.06,4.54,0.1,7.34,0.5","M51.75,10.5c1.19,1.19,2,3,2,5c0,8.65,0,55.15-0.14,74.75c-0.03,4.19-0.07,7.15-0.11,8.25","M50.75,39.5c0,1.12-0.61,2.44-1.42,3.95C41.75,57.5,26.7,73.93,15.75,80.25","M54.5,39c4.62,6,23,25.75,31.76,34.61c2.27,2.29,4.61,4.39,7.49,5.64"],"n":[[12.5,41.5],[42.5,11.5],[37.5,50.5],[66.5,49.5]]},"金":{"p":["M51.75,11.88c0.25,1.52-0.22,3.57-0.8,4.84C47.73,23.79,33.13,47.1,14.5,58","M52.25,18.25c9.5,7.5,34.14,30.88,37.21,32.67c3.12,1.82,4.14,2.66,5.54,2.83","M34.02,47.08c1.69,0.65,3.85,0.36,5.6,0.21c6.91-0.6,14.33-1.69,23.99-2.64c2.07-0.2,4.1-0.4,6.15,0.12","M30.18,64.96c1.95,0.67,4.47,0.31,6.47,0.12c9.24-0.87,17.42-1.58,31.35-2.53c2.3-0.16,4.68-0.36,6.96,0.08","M51.47,48.82c0.89,0.85,0.89,3.76,0.89,4.43c0,3.64,0.27,38.71,0.22,39.82","M31,74.75c3.25,3,7.48,9.27,8.5,12","M73.01,72.11c0.24,1.14,0.11,2.46-0.54,3.51C70.38,79,66.44,83.22,63,86","M18.5,94.86c2.88,1.01,6.41,0.4,9.37,0.15c16.55-1.42,32.95-2.12,51.51-3c3.13-0.15,6.32-0.27,9.38,0.59"],"n":[[43.25,13.13],[60.5,21.5],[42.5,43.5],[21.5,66.5],[56.5,54.5],[23.5,78.5],[78.5,74.5],[10.5,96.5]]},"土":{"p":["M26.63,50.89c1.63,0.4,4.64,0.6,6.26,0.4C43.5,50,62.12,48,75.66,46.92c2.71-0.22,4.36,0.19,5.72,0.39","M52.17,17.37c1.17,1.17,2.02,3.13,2.02,4.64c0,10.25,0.14,61.06,0.14,63.36","M15.38,87.73c2.12,0.54,6.01,0.73,8.12,0.54C46,86.25,69,84.62,90.34,83.79c3.53-0.14,5.65,0.26,7.41,0.53"],"n":[[19.5,51.13],[41.5,17.5],[6.5,86.5]]},"山":{"p":["M52.49,15.5c1.38,1.38,2.26,3.5,2.26,5.75c0,0.75-0.22,58.3-0.25,59.25","M21.49,54.5c0.88,0.88,1.39,2.25,1.26,3.75c-0.58,6.99-1,16-2.5,23c-0.7,3.26,0.11,4,2,3.75c17-2.25,47.12-5.12,65.5-6","M89.24,49c0.94,0.94,1.64,2.38,1.51,4.25c-0.25,3.68-1.83,20.3-2.55,28.77c-0.22,2.64-0.39,4.51-0.45,4.98"],"n":[[45.75,10.63],[12.75,52.63],[83.25,43.63]]},"川":{"p":["M27.22,25.68c0.91,1.57,1.18,3.45,1.19,5.37C28.5,43.5,28.5,69,17.39,84.15","M53.75,23.63c0.94,0.94,1.41,2.37,1.41,3.9c0,0.58-0.01,28.48-0.08,41.71c-0.02,3.31-0.04,5.74-0.06,6.63","M85.56,15.63c1.09,1.09,1.76,2.62,1.76,4.25c0,0.74,0.23,46.86,0.09,66.12c-0.03,4.31-0.06,7.61-0.09,8.63"],"n":[[18.5,25.5],[45.75,23.5],[75.5,16.5]]},"天":{"p":["M21.63,24.83c1.81,0.46,5.14,0.4,6.94,0.21c14.55-1.53,35.18-4.16,50.1-5.25c3.01-0.22,4.83,0.22,6.34,0.45","M25.31,51.64c2.09,0.31,3.47,0.4,5.94,0.11c10.62-1.25,35.88-4.38,45.96-4.93c1.74-0.1,3.62,0.03,5.99,0.45","M50.32,26c0.68,1,1.3,3.43,1.29,5.37c-0.24,30.51-14.86,50.88-33.86,60.25","M50.1,51.39C58.71,60,75.07,78.48,86.59,87.05c2.33,1.73,4.41,3.08,7.91,4.2"],"n":[[12.75,22.63],[17.25,51.13],[42.75,36.13],[65.25,61.63]]},"気":{"p":["M37.75,9.25c0.25,1.62-0.25,2.75-1,4.25C35.63,15.74,28,25.25,24,29","M36.5,21.25c1.33-0.03,3.29-0.05,4.8-0.32c9.2-1.68,18.17-3.46,26.98-5.27c1.63-0.33,3.71-0.64,5.21-0.91","M31.25,32.75c1.5,0.38,3.3,0.26,4.96,0.08c7.67-0.83,19.54-2.58,29.14-4.39c1.94-0.37,3.64-0.41,4.91-0.45","M18.5,47c1.88,0.75,4,0.88,6.25,0.5c15.08-2.51,35-5.62,48.25-8c4.73-0.85,5.6,0.47,4.5,6.25c-4,21,0.71,40.32,11.5,50c7.25,6.5,6.5,0.75,6-5.25","M57,51.75c0.12,1.62-0.17,3.03-1,4.75C49.5,70,40.25,82.75,25.75,93.25","M30,63.75C41.5,68,54.5,78,62.25,90.5"],"n":[[29.5,10.5],[43.5,17.5],[35.25,30.13],[10.5,48.13],[48.5,53.5],[20.5,63.13]]},"雨":{"p":["M25.75,22.37c1.87,0.4,4.47,0.62,6.32,0.4c11.68-1.39,28.28-3.77,41.25-4.64c2.49-0.17,4.37-0.12,7.18,0.28","M15.5,41.25c1.25,1.5,1.66,3.26,1.89,5.19c1.24,10.69,2.19,26.61,2.66,36.31c0.13,2.7,0.2,5,0.2,6","M18.25,44.25c1.42-0.09,62.76-5.33,69.5-6c2.5-0.25,4.61,1,4.5,3.75c-0.5,12.75-1.77,28.11-6,44.75c-1.88,7.38-5.38,1.88-8.5-1.25","M52.25,23.5C53.31,24.56,54,26.25,54,28c0,0.82-0.25,37.8-0.43,53c-0.04,3.43-0.07,5.74-0.07,6.25","M31,53.5c4.21,1.24,8.95,3.94,11.25,6","M30.5,68.75c3.8,1.26,9.68,5.89,11.75,8","M66.88,48.88c4.98,1.99,10.63,5.97,12.62,7.62","M67.25,66.5c2.75,1,9,5.5,11,7.75"],"n":[[18.75,22.63],[9.5,48.5],[21.5,40.5],[45.5,31.25],[23.25,56.25],[23.0,70.75],[59.0,51.5],[58.5,66.25]]},"電":{"p":["M34.66,16.19c2.31,0.7,4.78,0.25,7.11-0.04c6.03-0.75,16.15-1.97,23.49-2.76c2.19-0.23,4.03-0.14,6.05,0.1","M19.51,29.11c-0.2,5.55-1.93,11.7-3.21,17.3","M20.85,32.18C37.62,30.38,70,25.62,86.4,25.2c9.1-0.24,2.35,6.05-0.78,9.53","M50.92,17.26c1.1,1.1,1.83,2.49,1.83,3.76c0,3.98-0.16,17.08-0.23,23.73c-0.02,2.1-0.04,3.56-0.04,3.89","M32.75,36.46c3.42,0.53,8.09,2.12,9.96,3","M31.25,45c3.16,0.57,8.05,2.68,9.77,3.64","M65.5,33.47c3.66,0.79,7.81,2.37,9.28,3.03","M65.54,41.89c2.82,0.77,6.67,3.06,8.21,4.34","M25.86,55.87c0.89,1.04,1.07,1.52,1.21,2.88c0.47,4.62,2.55,21.84,2.55,22.22c0,0.43,0.19,1.93,0.37,2.79","M28.04,57.11c10.79-1,41.49-4.23,43.85-4.37c4.11-0.24,5.36,1.76,4.73,4.82c-0.27,1.31-2.37,9.94-4.05,17.74c-0.2,0.95-0.69,2.39-0.69,3.04","M29.46,68.34c7.42-0.97,36.17-3.47,44.14-3.8","M31.02,80.34C42.25,79,59.5,77.75,71.25,76.75","M48.42,57.62c1.08,1.13,1.45,2.8,1.45,4.78c0,4.85-0.1,12.75-0.1,18.85c0,12.75,1.48,14.5,20.5,14.5c19.23,0,20.18-2.75,20.18-10.82"],"n":[[28.5,18.5],[12.5,31.63],[22.5,28.5],[45.5,24.5],[26.5,40.5],[24.5,47.5],[59.5,35.5],[58.5,43.5],[19.5,62.5],[27.5,54.5],[31.5,65.5],[31.5,77.5],[53.5,62.5]]},"年":{"p":["M40.01,11.89c0.24,1.61-0.01,2.86-0.84,4.46c-2.53,4.84-6.91,11.4-15.86,19.62","M39.13,23.62c2.25,0.38,4.4,0.18,5.79,0.03c11.7-1.27,21.33-2.9,33.22-4.07c2.3-0.23,4.2,0,5.35,0.26","M30.13,43.59c1.36,0.33,3.87,0.46,5.21,0.33c10.91-1.05,28.53-3.42,40.78-4.26c2.26-0.15,3.63,0.16,4.76,0.32","M33.75,44.5c1,1.25,1,1.97,1.01,3.5C34.8,52.33,35,65.29,35,66.25","M13.88,67.74c1.97,0.47,5.61,0.66,7.57,0.47c20.21-2.03,36.35-4.62,66.65-5.31c3.29-0.08,5.26,0.22,6.91,0.46","M56.56,25.46c1.12,1.12,1.79,3.54,1.79,4.94c0,0.89-0.05,44.26-0.13,61.6c-0.01,3.12-0.03,5.39-0.05,6.38"],"n":[[32.25,11.5],[46.5,19.5],[31.5,41.5],[27.5,53.5],[6.5,69.5],[50.5,33.5]]},"時":{"p":["M16,29.84c0.75,0.66,1.21,1.62,1.21,3.07c0,1.18-0.16,30.08-0.21,40.85c-0.01,2.42-0.02,3.95-0.02,4.08","M17.78,30.74c4.65-0.63,16.12-2.07,17.6-2.25c1.52-0.18,3,1.5,2.88,2.57c-0.24,2.17-0.36,24.9-0.35,40.79c0,1.63-0.12,3.35-0.12,4.43","M18.75,52c4.5-0.75,13.5-2.12,18.22-2.35","M17.8,74.52c6.2-0.92,11.45-1.89,18.94-2.7","M51.44,29.03c1.37,0.44,3.63,0.34,5,0.19c9.79-1.09,16.34-2.34,25.62-3.08c2.27-0.18,3.9-0.04,5.04,0.18","M67.59,11.37c0.89,0.9,1.59,2.24,1.59,3.75c0,8.39,0.03,27.02,0.03,27.6","M45.38,45.35c1.49,0.44,4.21,0.59,5.71,0.44c11.29-1.16,25.66-3.29,39.2-3.99c2.48-0.13,3.97,0.21,5.21,0.43","M46,60.99c1.43,0.46,4.04,0.58,5.49,0.46c12.01-1.07,26.89-3.07,39.07-3.89c2.38-0.16,4.41,0.22,5.6,0.44","M78.07,46.08c1.11,1.11,1.66,2.56,1.71,5.06c0.23,12.03-0.09,34.43-0.09,38.52c0,9.83-5.42,2.19-7.66-0.04","M56.75,70.38c2.87,1.76,6.55,6.38,7.27,9.12"],"n":[[9.75,39.13],[18.5,27.5],[21.5,48.13],[21.33,70.5],[45.5,27.13],[58.5,11.5],[45.75,42.13],[44.25,57.13],[71.25,54.13],[47.25,76.63]]},"間":{"p":["M18.64,15.3c0.71,0.71,1.18,1.82,1.18,3.43c0,3.89-0.05,56.65-0.19,72.77c-0.02,1.92-0.03,4.03-0.05,4.65","M21.01,16.81c5.75-0.6,18.73-2.74,20.5-2.84c1.85-0.1,2.86,0.28,2.9,2.02c0.06,2.75-0.5,16.1-0.85,20.76c-0.12,1.55-0.19,2.57-0.19,2.7","M20.95,27.27c5.99-0.61,14.92-2.02,21.88-2.6","M21.02,39.04c8.11-1.19,14.14-2.1,21.31-2.64","M63.19,13.1c0.98,0.98,1.34,2.15,1.34,2.97c0,5.8-0.08,12.65-0.06,18.93c0.01,2.01,0.02,3.4,0.06,3.58","M65.32,14.77c5.97-0.68,20.69-3.19,22.38-3.28c1.8-0.09,2.81,0.88,2.81,2.82c0,17-0.22,66.12-0.22,78.44c0,10.5-6.35,1.36-7.72,0.23","M65.63,24.79c4.49-0.42,19.73-1.99,23.35-1.99","M65.22,36.07c6.41-0.32,16.53-1.32,23.49-1.81","M40.56,50.95c0.74,0.74,1.04,1.93,1.04,2.99c0,0.83-0.08,20.84-0.05,29.06c0.01,2.25,0.02,2.77,0.05,3","M42.26,52.09c5.56-0.48,19.71-1.98,21.3-2.1c1.68-0.13,2.76,1.46,2.63,2.24c-0.21,1.24-0.41,20.66-0.48,29.02c-0.02,2.29-0.03,3.8-0.03,3.97","M42.64,66.6c5.11-0.48,17.36-1.73,21.88-2.07","M42.25,82.8c5.13-0.3,17-1.55,22.26-2.05"],"n":[[12.75,23.5],[21.75,13.63],[24.75,24.5],[24.75,35.5],[56.5,21.5],[65.25,11.5],[68.54,22.5],[68.5,33.5],[34.5,57.5],[42.75,48.5],[44.5,63.5],[44.31,79.5]]},"今":{"p":["M49.42,14.25c0.1,1.11-0.11,2.93-0.71,4.47C44.5,29.5,32,47.25,11.5,61.75","M50.66,18.99c6.1,7.28,32.37,31.03,39.1,36.36c2.28,1.81,5.21,2.58,7.49,3.09","M39.23,50.26c1.27,0.24,2.64,0.37,4.13,0.18c5.39-0.68,11.02-1.69,15.86-2.31c1.8-0.23,3.66-0.38,4.8-0.08","M33.25,67.75c2.12,0.38,3.57,0.61,6,0.25c6.31-0.93,18.5-3.25,25.24-4.44C68.48,62.85,70,65,68,68.75C63.33,77.5,58.75,85,53,94.5"],"n":[[41.5,13.5],[58.5,22.63],[38.5,47.5],[25.5,69.5]]},"午":{"p":["M37.5,9.14c0.06,0.7,0.22,1.85-0.11,2.83C35.25,18.25,27,29.62,17.5,39","M32.13,27.28c2.75,0.09,4.3-0.07,5.82-0.21c12.92-1.2,20.78-2.82,33.1-4.68c2.49-0.38,4.69-0.24,5.95,0.03","M13.88,54.53c3,0.72,7.23,0.71,9.74,0.46c19.64-1.99,42.64-4.99,63-6.16c4.22-0.24,6.77,0.22,8.89,0.45","M53.06,28.13c1.03,1.03,1.79,2.37,1.79,4.33c0,0.88-0.02,44.17-0.13,61.04c-0.02,2.88-0.03,4.96-0.05,5.88"],"n":[[29.5,9.5],[40.5,23.5],[6.5,57.5],[46.5,35.5]]},"半":{"p":["M26.02,22.58c3.9,2.41,10.07,9.89,11.04,13.63","M82.75,18.75c0.16,1.19-0.39,2.25-1.01,3.2c-2.57,3.96-7.16,8.76-12.62,12.92","M28.3,48.57c1.78,0.38,5.07,0.21,6.83,0.03c10.62-1.09,29.12-2.99,38.5-3.67c2.97-0.22,4.75-0.17,6.24,0.02","M13.5,67.22c2.25,0.91,6.85,1.03,9.22,0.78c18.28-1.87,40.4-3.58,62.61-4.38c4-0.14,6.41,0.25,8.42,0.52","M52.67,11.5c1.23,1.23,1.85,3.17,1.85,4.4c0,7.6,0.1,54.35,0.1,75.1c0,3.18-0.07,5.46-0.11,6.5"],"n":[[19.5,23.5],[73.5,18.5],[21.5,49.5],[5.5,68.5],[44.5,12.5]]},"毎":{"p":["M44.13,10.62c0.11,1.39-0.04,2.48-0.54,3.78c-2.23,5.81-9.37,16.73-16.84,22.34","M43.77,23.04c1.73,0.08,3.68,0.03,4.73-0.04c6.88-0.46,19.87-3.02,27.66-4.42c2.11-0.38,3.74-0.39,5.84-0.14","M41.55,34.87c1.1,0.91,1.96,3.97,1.36,6.3C40.25,51.5,33.25,67,29.45,72.74c-1.98,2.99-0.52,4.58,1.57,4.62c11.98,0.26,25.1,1.88,37.95,5.72c5.92,1.77,11.28,4.6,15.77,7.92","M44.26,37.32c9.17-1.07,22.11-2.57,28.58-3.32c3.9-0.45,6.36,2.01,6.1,5.12c-1.44,17.51-4.81,42.51-11.32,56.07c-2.99,6.22-6.5-1.15-7.52-2.27","M58.71,39.5c0.51,1,0.75,2.74,0.53,4c-1.53,8.5-7.11,27-9.92,35","M10.88,58.99c2.46,0.56,6.98,0.49,9.45,0.31c21.05-1.54,44.8-3.42,69.3-3.88c4.11-0.08,6.57,0.26,8.62,0.54"],"n":[[37.5,10.5],[50.5,19.5],[34.5,43.5],[45.5,33.5],[51.5,45.5],[3.5,60.5]]},"先":{"p":["M37.51,21c0.07,0.62,0.15,1.61-0.14,2.49C35.25,29.88,31.62,37.38,24.5,45","M38.13,32.04c1.5,0.09,3.95-0.16,4.64-0.22c6.48-0.57,20.36-1.82,27.82-2.94c1.65-0.25,3.66-0.13,5.16,0.27","M52.81,12.38c1.28,1.28,2.01,3.12,2.01,4.75c0,0.75-0.05,31.92-0.07,32.87","M15.88,53.26c3.42,0.98,7.15,0.5,10.62,0.22c15.99-1.3,38.99-3.55,59-4.4c2.94-0.13,5.84-0.03,8.75,0.47","M45.18,55.68c0.32,1.45,0.15,2.48-0.15,3.85C43.24,67.65,35,86.62,20,96.38","M60.49,53.62c1.07,1.07,1.38,2.71,1.38,4.98c0,7.78-0.22,14.88-0.22,21.89c0,15.14,1.1,16.04,15.85,16.04c14.62,0,15.64-1.78,15.64-11.29"],"n":[[29.5,20.13],[42.5,28.5],[43.5,11.5],[7.5,54.5],[36.75,62.13],[53.5,65.5]]},"生":{"p":["M31.26,25.89c0.36,1.36,0.35,2.65-0.05,3.79c-2.34,6.69-7.24,17.22-14.96,24.19","M31.13,40.67c2.37,0.33,4.03,0.07,5.64-0.12c9.5-1.1,25.15-4.12,35.35-5.83c2.51-0.42,4.86-0.73,7.38-0.33","M52.31,12.63c1.28,1.28,2.01,3.12,2.01,5.23c0,4.01,0,65.14,0,69.77","M29.38,64.03c2.64,0.67,5.38,0.31,8.04-0.02C49.45,62.51,62.16,61,72.5,59.86c2.38-0.26,4.99-0.76,7.38-0.23","M15.75,90.25c3.04,0.75,6.21,0.94,8.4,0.8C40.62,90,68.12,86.5,83.3,85.75c3.63-0.18,7.68,0,10.07,0.73"],"n":[[22.75,25.63],[36.0,37.28],[42.5,10.5],[21.5,66.13],[8.5,89.5]]},"子":{"p":["M33.28,19.04c1.84,0.71,3.7,0.86,5.4,0.63c4.95-0.67,27.95-4.58,29.86-4.92c3.46-0.62,4.06,1.36,2.11,3.58c-1.95,2.22-11.41,13.17-16.35,17.19","M52.48,37.74c6.42,2.97,11.75,30.73,5.24,52.57c-2.8,9.38-8.09,2.96-10.47,0.99","M12.25,51.48c3.75,1.14,8.79,1.03,12.48,0.49c16.77-2.47,42.86-5.84,58.53-6.75c4.26-0.25,9.11-0.34,13.11,0.57"],"n":[[25.5,20.5],[44.5,42.5],[4.5,53.5]]},"女":{"p":["M53.21,18.37c0.54,2.13,0.26,3.41-0.25,5.25C50.38,33,42.62,52.75,35.75,64c-1.39,2.27-1,3.5,1,3.5c11.63,0,28.46,7.48,38.83,16.41c2.56,2.21,4.68,4.51,6.17,6.84","M69.62,42.18c0.5,1.7,0.63,3.57-0.01,5.93C65.93,61.8,54.61,81.6,27,91.75","M13.88,50.43c3.48,1.39,7.26,0.85,10.88,0.53c19.52-1.7,42.04-4.08,60.61-4.63c3.66-0.11,7.21-0.1,10.62,1.42"],"n":[[45.0,17.5],[68.5,37.5],[5.5,51.5]]},"男":{"p":["M26.5,14.25c0.88,0.88,1.56,1.99,1.73,2.98c0.84,4.77,2.47,16.75,3.34,26.04c0.18,1.95,0.37,2.37,0.55,4.23","M29,15.95c11.38-1.45,41.21-4.57,49.56-4.71c3.9-0.07,5.44,1.51,4.91,5.29c-0.45,3.21-3.15,15.19-4.94,22.23c-0.41,1.62-0.79,2.99-1.4,4.19","M54,15.97c0.77,0.77,1,1.91,1,2.79c0.02,6.32,0.2,22,0.2,22.75","M30.98,30.82C45,29.12,57.12,28,80.53,26.34","M32.87,44.74c11.38-1.24,28.38-2.99,44.14-3.7","M19.98,60.98c2.15,0.67,4.58,0.78,6.77,0.53c13.46-1.53,42.24-5.66,51.88-6.86c5.26-0.66,6.86,1.04,5.72,6.27c-1.92,8.83-9,27.39-15.66,33.19c-5.11,4.45-7.44,2.14-9.69-0.86","M53.22,46.43c0.28,1.32,0.29,3.04-0.2,4.57C49.12,63.12,38,81.25,17.14,92.06"],"n":[[18.75,19.5],[31.5,12.5],[47.5,24.13],[34.0,27.5],[34.5,41.5],[11.5,63.5],[45.5,52.5]]},"父":{"p":["M38.49,18.25c0.39,1.38,0.07,2.89-0.59,4.16C32,33.91,26.32,39.13,18.75,45.62","M69.38,19.5c7.25,4,14.29,9.68,18.88,15.5","M67.7,39.68c0.55,1.57,0.31,3.8-0.42,5.92C60.63,64.87,48,80.25,23,90.25","M34.25,47c4.83,0,29,25.38,45.99,37.02c3.54,2.43,7.39,4.55,11.51,5.77"],"n":[[30.5,18.5],[61.25,19.5],[57.5,41.5],[34.5,44.63]]},"母":{"p":["M34.82,19.37c1.14,1.02,1.72,3.42,1.41,6.09c-1.46,12.62-8.22,32.3-13.04,44.1c-1.47,3.6-0.44,5.27,3.63,5.2c11.37-0.18,27.52,2.13,40.68,7.24c4.98,1.93,9.54,4.26,13.25,7.01","M37.32,22.07c4.81,0.56,13.81-1.32,39.18-6.07c4-0.75,5.92,0.77,5.5,4.25c-2.25,18.62-7,49-16.06,69.18c-3.36,7.49-9.86,1.68-11.42,0","M49,28.5c3.88,1.98,10.03,8.16,11,11.25","M45.25,57.62c3.79,1.96,9.8,8.07,10.75,11.12","M9.88,51.45c2.21,0.63,6.26,0.87,8.46,0.63C46.77,49,67.12,47,90.65,46.07c3.68-0.15,5.89,0.3,7.72,0.61"],"n":[[27.5,26.5],[39.5,18.5],[41.5,32.5],[37.5,60.5],[2.5,54.13]]},"友":{"p":["M17.88,37.23c2.13,0.54,5.78,0.58,7.89,0.29c17.48-2.39,35.98-4.39,54.65-5.48c3.54-0.21,5.68,0.01,7.46,0.28","M48.22,14.14c0.53,2.11,0.53,4.3,0.31,6.73C47,38,33,72.5,15.5,85.25","M42.66,54.86c1.09,0.27,2.51,0.28,3.59,0.14c6.88-0.88,16.62-3.25,22.43-4.88c3.45-0.97,4.6,1.45,3.11,4.55C66.5,65.62,48.12,87.75,24,96.5","M41.25,63.5c5.15,0.45,27.5,18.62,40.93,26.36c3.2,1.84,6.65,3.76,10.32,4.39"],"n":[[10.5,38.5],[38.5,14.5],[46.5,51.5],[38.5,71.5]]},"名":{"p":["M54.2,12.64c0.3,1.61-0.07,2.99-0.69,4.24c-3.49,7.13-13.28,19.29-25.96,27.54","M53.25,24.16c0.88,0.47,1.95,0.5,3.28,0.37c4.37-0.43,11.99-2.47,17.81-4.1c4.18-1.17,5.46,1.02,4.41,3.51C72.25,39.38,43.88,69.62,16,77.5","M43.62,40.88c3.62,2,8,6,9.68,9.58","M42,67.81c0.91,0.91,1.62,2.19,1.83,3.33c0.5,2.82,2.15,14.38,3.05,20.86c0.3,2.12,0.52,3.7,0.59,4.25","M44.53,69.52c10.82-1.38,32.39-4.4,38.01-4.53c2.76-0.06,4.08,1.63,3.25,4.64c-1.13,4.06-3.52,14.04-4.64,20.36","M47.99,93.99c7.26-0.61,19.65-1.61,29.54-2.37c2.19-0.17,4.24-0.28,6.04-0.31"],"n":[[46.5,12.5],[60.5,20.5],[38.5,48.5],[37.5,77.5],[54.5,64.5],[50.5,90.5]]},"本":{"p":["M20.5,33.5c1.93,0.62,4.91,1.07,8.1,0.75C42.43,32.88,66,30.75,79.64,30c3.2-0.18,7.22,0.25,9.23,0.5","M52.1,11.12c1.25,1.25,2.05,3.23,2.05,4.99c0,0.84,0,57.16-0.02,76.76c-0.01,3.96-0.01,6.42-0.02,6.62","M51.75,33.5c0,1-0.41,2.22-1.29,3.88C43.62,50.25,30.12,65.5,13.25,75.5","M54.75,35.5c4.92,5.74,23.48,23.33,32.85,31.27c2.58,2.18,5.16,4.41,8.52,5.23","M33.88,73.92c1.5,0.46,2.74,0.75,5.3,0.59c9.95-0.63,21.2-2.13,27.96-2.95c1.93-0.23,3.62-0.31,6-0.02"],"n":[[13.5,34.5],[42.5,11.5],[38.5,44.5],[66.5,43.5],[26.5,77.5]]},"学":{"p":["M29.5,17.25c3.5,3,6.5,7.25,7.75,9.75","M49,12c1.25,2,4.75,8.25,5.25,11.5","M75,11c0.25,1.75-0.12,2.75-0.75,4.25c-1.29,3.1-4.25,7.38-6.5,9.75","M21.25,33.75c-0.12,4.75-2,12.5-3.75,16.25","M23.5,36.5c17-1.62,42.38-5.5,60-5.75c9.5-0.13,4.12,5.12,0,9","M37.25,46.5c1,0.25,3.75,0.25,5.5-0.25s18.25-4,20-4s2.75,0.75,1,2.25S54.5,53.5,53,54.75","M50.75,55.75c4,8.75,7.18,24.67,1.75,38c-2.75,6.75-7.75,1.25-9.75-2","M15.75,67.75c1.75,1,4.64,1.36,7.5,1c15.88-2,44.43-6.25,61.37-5.5c2.5,0.11,4.72,0.25,6.39,1"],"n":[[20.25,13.63],[39.75,8.5],[66.5,8.5],[14.5,34.63],[24.5,32.5],[29.25,48.5],[44.5,58.63],[8.5,72.5]]},"校":{"p":["M11.53,40.68c1.1,0.32,2.6,0.45,4.53,0.32c5.4-0.35,16.57-3,23.14-4.04c1.25-0.2,2.3-0.18,3.07,0","M28.99,17.25c1.07,1.07,1.76,3.25,1.76,5.25c0,0.77-0.03,48.09-0.18,65.25c-0.03,3.03-0.05,5.16-0.07,6","M30.25,40.75c0,1.25-0.49,2.66-0.96,3.77C25.28,53.91,20.88,62.25,15,70","M33.75,51.25c2.75,1.5,6,5.25,7.25,7.75","M66.39,15.5c0.99,0.99,1.38,1.88,1.38,3.62c0,4.25-0.02,7.62-0.08,10.41","M48.12,31.71c2.3,0.29,3.9,0.44,6.09,0.2c10.28-1.16,20.32-2.66,32.45-3.53c2.35-0.17,4.03-0.01,5.33,0.32","M59.24,38.93c0.2,0.53,0.06,2.27-0.4,3.14C57,45.5,53.75,49.5,50,52.5","M79.27,38.5c4.34,3.07,8.73,8.68,10.9,12.41","M79.15,49.18c0.35,1.32,0.17,2.62-0.54,4.18C72.25,67.25,58.75,83.25,44,91.25","M55.95,55.88c6.3,3.37,21.64,22.12,31.45,30.33c2.64,2.21,5.07,4.15,8.6,4.44"],"n":[[5.5,41.5],[18.75,16.5],[19.5,52.5],[35.5,49.5],[58.5,12.5],[47.25,28.5],[50.5,41.5],[70.5,40.5],[71.5,50.5],[61.5,58.5]]},"国":{"p":["M19,16.82c1.09,1.09,1.61,2.51,1.61,4.41c0,14.65-0.22,44.9-0.22,71.53c0,1.95-0.06,3.86-0.09,5.75","M21.52,18.67C41.38,16.75,74.03,13.5,85,13.5c3.38,0,5,1.85,5,5.25c0,15.36-0.04,47.89-0.08,70.62c0,1.68,0,3.31,0,4.88","M35.12,33.88c1.32,0.28,4.2,0.44,5.51,0.28c10.47-1.29,20.62-2.54,28.62-3.13c2.02-0.15,3.88-0.19,5.56,0.04","M52.8,34.89c0.96,0.97,1.47,2.48,1.47,3.81c0,3.99-0.13,24.74-0.09,33.55","M37.58,52.16c1.79,0.22,3.41,0.14,5.36-0.08c7.56-0.83,17.56-1.99,25.38-2.8c1.25-0.13,4.02-0.15,5.89,0.17","M31.08,75.14c1.54,0.36,3.85,0.28,5.19,0.16c9.98-0.92,25.85-2.67,37.03-3.54c2.15-0.17,5.04-0.18,6.12,0.13","M67.75,56.62c3,1.75,6.12,5.12,8,8.38","M21.5,93.01c14.25-0.51,48.38-1.89,67-2.51"],"n":[[12.5,25.63],[22.5,14.5],[27.75,35.5],[45.75,43.5],[30.5,54.13],[29.25,70.63],[77.25,60.13],[25.5,88.63]]},"語":{"p":["M26,15.25c2.82,1.41,7.29,5.8,8,8","M12.37,32.97c1.25,0.28,2.88,0.66,4.36,0.53c7.02-0.59,17.78-1.75,25.95-3c1.52-0.23,3.57-0.38,5.16,0.03","M18.73,45.76c0.38,0.18,2.71,0.2,3.1,0.18c3.97-0.21,9.79-1.19,14.46-2.31c1.67-0.4,2.71-0.38,3.86-0.08","M18.73,58.89c0.89,0.23,1.89,0.36,3.35,0.15c3.89-0.54,10.71-1.51,14.85-2.29c0.7-0.13,1.82-0.26,2.61-0.1","M17.14,71.9c0.63,0.62,1.12,1.65,1.23,2.57c0.63,5.03,1.51,10.28,2.23,15.59c0.14,1.03,0.27,2.02,0.41,2.93","M19.37,73.6c5.67-0.94,15.47-2.73,20.36-3.48c1.49-0.22,2.39,1.05,2.18,2.08c-0.71,3.44-2.27,9.75-3.23,13.89","M21.47,89.02c3.95-0.45,10.71-1.19,16.28-1.61c1.21-0.09,2.36-0.17,3.41-0.22","M51.79,17.49c1.38,0.26,3.91,0.28,5.27,0.15C63.88,17,72.62,15.62,80,15.32c2.3-0.1,3.67,0.04,4.81,0.15","M67.75,20.25c0.37,1.25,0.5,2.38,0.23,3.75c-0.75,3.78-6.03,23.83-7.96,31.58","M52.18,36.96c1.82,0.66,4.17,0.95,5.84,0.66c8.48-1.5,16.13-3.06,22.74-4.1c2.49-0.39,4.05,1.27,3.71,2.93c-0.6,2.93-2.48,11.43-3.74,17.86","M46.33,58.46c1.13,0.24,3.94,0.2,5.07,0.08c12.34-1.29,19.11-2.39,40.88-4.02c1.88-0.14,3.75-0.02,4.69,0.09","M52.5,69.88c0.93,0.93,1.42,2.28,1.54,3.31c0.71,6.06,1.42,12.65,2.06,19.3c0.15,1.5,0.28,2.44,0.4,3.75","M54.99,71.67c9.47-1.45,23.75-3.41,28.85-3.9c2.14-0.21,3.28,0.98,2.86,2.93c-0.84,3.88-3.08,12.57-4.39,17.58","M57.2,91.49c5.94-0.55,14.67-1.24,23.54-1.76c1.3-0.08,2.63-0.13,3.97-0.2"],"n":[[20.25,13.63],[3.75,33.13],[9.75,45.13],[9.75,58.63],[9.75,73.63],[20.25,70.63],[24.75,85.63],[50.25,13.63],[74.25,25.63],[51.75,34.63],[47.25,54.13],[44.25,85.63],[56.25,67.63],[60.75,87.13]]},"高":{"p":["M52.47,11.75c1.08,1.08,1.48,2.25,1.48,4.22c0,1.53-0.12,4.28-0.12,5.45","M22.9,25.7c2.68,0.3,4.96,0.26,7.47-0.04c14.76-1.78,35.83-4.16,49.3-5.17c2.89-0.22,4.99-0.12,6.81,0.33","M36.25,34.75c1,0.63,1.5,1.5,1.78,2.89c0.72,3.59,1.36,7.37,2.05,11.85c0.2,1.3,0.17,1.82,0.44,3.01","M39.05,36.33c9.95-1.71,23.99-3.65,29.61-4.1c2.96-0.23,3.83,1.02,3.14,3.31c-0.88,2.93-2.17,7.01-3.32,10.2","M41.28,49.94c6.57-0.42,16.36-1.87,25.72-2.71c1.3-0.12,2.59-0.22,3.85-0.31","M21,60.25c1.31,1.31,1.9,2.76,2.21,5c0.79,5.62,2.21,18.19,3.16,26.99c0.15,1.39,0.28,2.67,0.38,3.76","M24.06,64c16.08-1.51,58.63-6.55,60.19-6.75c3.75-0.5,6,1.5,5.25,6.25c-1.49,9.45-2.62,19.62-5.25,28.25c-2.05,6.75-5.38,2.5-7.8,0","M41.5,71.68c0.66,0.66,1.16,1.63,1.31,2.47c0.89,2.82,1.58,7.24,2.39,11.81c0.21,1.16,0.4,1.78,0.56,2.79","M44.02,73.08c6.79-1.36,17.1-2.86,20.92-3.35c1.81-0.23,3.31,1.02,3.13,2.5c-0.35,2.92-1.96,8.31-3.12,11.75","M46.44,87.05c4.61-0.4,11.01-1.31,17.32-1.94c0.88-0.09,1.77-0.17,2.65-0.26"],"n":[[44.25,10.63],[14.25,25.5],[27.75,37.63],[39.75,33.13],[44.25,46.63],[14.25,69.13],[29.25,58.63],[35.25,79.63],[44.25,70.63],[47.25,84.13]]},"長":{"p":["M34,14.75C35.25,16,36,18,36,19.5s0,33.5,0,35.75","M37.75,16c9.6-0.15,21.73-3.26,26.63-4.2c1.97-0.38,3.9-0.41,5.87,0.06","M37.25,29.5C48.12,28.25,57,27,64,25.72c1.96-0.36,3.76-0.25,5.25,0.06","M37.5,42.5c8.88-0.86,21.62-2.62,26.75-3.53c1.97-0.35,3.88-0.32,5.75,0","M10.88,58.23c3.14,0.86,6.44,0.68,9.62,0.29c19.73-2.35,44.86-6.1,65-7.61c2.97-0.22,5.7-0.08,8.63,0.4","M31.25,60.25c0.94,0.94,1.39,2.38,1.39,4c0,11.82-0.7,28.19-0.7,30.19s1.65,3.14,3.74,1.64c2.09-1.5,17.25-11.09,20.03-12.59","M76.52,55.25c0.23,1.25-0.33,2.45-1.05,3.41C73.5,61.25,69.62,65,64.62,68.75","M46.5,62.25c8.21,0,34.52,25.9,44.28,29.5C93.12,92.61,94.51,93,97,93.5"],"n":[[29.25,24.13],[37.5,12.5],[40.5,25.63],[40.5,39.13],[3.75,59.5],[25.5,69.5],[81.5,61.5],[43.5,71.5]]},"白":{"p":["M55,13c0.38,1.5,0,3.25-0.57,4.29C51.32,22.93,46,31.12,36.81,40.22","M25.5,40.47c1.14,1.14,1.63,2.81,1.63,4.63c0,1.55,0.95,32.47,1.32,47.14c0.06,2.58,0.13,4.66,0.18,6","M28.27,43.98c13.98-1.73,39.08-4.47,49.67-5.48c5.19-0.5,7.37,0.76,7.06,5.38c-0.62,9.12-2.09,30.3-3.29,46.88c-0.17,2.42-0.33,4.65-0.46,6.57","M29.13,67.44C42.25,66,72.38,63.62,82.57,63.4","M29.69,94.49C43,93.75,66.62,92,80.19,91.41"],"n":[[46.5,13.5],[17.5,48.13],[29.5,40.5],[32.5,63.0],[32.5,91.5]]},"行":{"p":["M32.49,12c-0.12,1-0.45,1.9-1.1,2.62C28.29,18.06,22.2,22.6,12.5,28","M36.5,31.75c0.07,0.73,0.08,2.28-0.39,3.18C32.12,42.5,23.83,52.5,11,62.75","M25.57,51.75c0.9,0.9,1.23,2.25,1.23,3.26c0,0.72,0.04,24.47-0.07,35.49c-0.02,2.19-0.04,3.87-0.07,4.75","M50.5,18.45c1.44,0.35,3.81,0.52,5.23,0.35c7.14-0.8,16.01-2.43,24.49-3.06c2.38-0.18,3.83-0.06,5.02,0.11","M43.13,41.42c1.5,0.38,4.27,0.58,5.76,0.38c12.86-1.67,28.86-4.05,41.85-5.38c2.49-0.26,4.01,0.18,5.26,0.37","M71.52,41.33c1.26,1.26,1.76,2.79,1.76,5.27c0,14.56-0.26,38.66-0.26,43.62c0,8.03-7.21-0.5-8.71-1.75"],"n":[[25.75,10.5],[28.5,31.5],[19.5,65.5],[49.5,15.5],[43.5,38.5],[64.5,50.5]]},"来":{"p":["M25.54,28.33c1.61,0.39,4.58,0.53,6.19,0.39c16.32-1.46,27.01-3.46,43.69-3.67c2.69-0.03,4.31,0.18,5.65,0.38","M30.12,37.62c2.85,2.07,7.16,7.91,7.88,11.12","M74.52,33c0.08,0.98-0.11,1.9-0.58,2.77c-1.33,3.04-4.7,7.77-9.06,10.86","M16.62,57c2.28,0.5,4.9,0.74,8.42,0.5c14.81-1,39.08-3.5,58.03-4.25c3.54-0.14,6.33,0.25,8.55,0.5","M51.67,10.75c1.33,1,2.18,2.75,2.18,4.5c0,0.9,0.06,58.96-0.17,78c-0.03,2.77-0.07,4.71-0.1,5.5","M49.75,56.5c0,1.5-0.44,2.48-0.82,3.11C42.37,70.49,29,83.75,15.75,90.5","M55,56.25c4.38,3.88,19.75,19,29.73,26.28c2.82,2.06,6.52,4.5,10.02,5.22"],"n":[[18.5,28.5],[23.5,40.63],[65.5,35.5],[9.5,58.5],[42.5,13.63],[35.5,67.5],[70.5,66.5]]},"出":{"p":["M52.76,13.38c1.42,1.42,1.86,2.91,1.86,5.31c0,3.18,0.19,61.81,0.19,68.31","M29.02,36.13c0.98,1.12,1.23,2.87,1.06,4.04c-0.4,2.82-1.02,7.67-2.78,13.4c-0.43,1.41,0.07,2.84,1.55,2.39c10.61-3.24,33.9-5.33,55.97-6.28","M86.31,30.63c0.94,1.37,1.17,3,0.94,4.87c-0.62,5.12-0.86,7.07-1.66,13.48c-0.15,1.19-0.34,1.9-0.51,3.4","M25.27,71.13c1.11,1.11,1.6,2.74,1.31,4.29c-0.53,2.8-1.27,8.92-3.03,14.65c-0.43,1.41,0.57,3.11,2.05,2.64c12.9-4.08,41.9-6.21,59.47-7.03","M85.06,66.88c1.06,1.49,1.56,3.12,1.44,5.37c-0.27,4.8-0.23,9.14-0.45,13.51c-0.08,1.54-0.17,3.17-0.3,4.99"],"n":[[42.25,11.63],[20.25,35.63],[76.75,29.13],[16.75,71.13],[75.75,67.5]]},"入":{"p":["M54.75,48.75c-0.5,2-1.1,3.2-2.07,4.62C44.22,65.8,27.98,81.44,14.5,88","M36.5,20c8.25,1.38,15.12,34,48.81,62.08c2.71,2.26,5.56,4.8,9.44,6.42"],"n":[[45.0,51.0],[28.5,21.0]]},"見":{"p":["M32.5,15.46c0.96,0.96,1.18,2.1,1.18,3.52c0,1.12,0.07,27.43-0.02,39.27c-0.02,3.12-0.02,5.21,0.02,5.5","M34.65,17.15c9.23-1.27,22.23-2.65,31.1-3.65c2.99-0.34,4.26,1.01,4.26,3.55c0,2.5-0.1,28.08-0.14,38.96c-0.01,2.91-0.02,4.75-0.02,4.79","M34.84,31.1c7.28-0.6,25.03-2.98,33.9-3.38","M34.86,44.63C43.38,44,59,42.12,68.6,41.51","M34.71,59.66C44.5,59,58.38,57.5,68.45,57.03","M41.99,66.75c0.26,1.5,0.01,2.99-0.41,4.04c-2.7,6.83-13.83,20.83-28.41,27.87","M54.49,61.37c1.07,1.07,1.33,2.59,1.38,4.43c0.2,8.19,0.04,6.2,0.04,18.2c0,10.12,1.23,11.53,18.54,11.53c18.81,0,19.81-1.53,19.81-10.12"],"n":[[26.5,23.5],[35.5,13.5],[38.25,27.43],[38.25,40.63],[38.25,55.63],[32.5,74.5],[48.5,69.5]]},"聞":{"p":["M16.14,17.97c0.94,0.94,1.51,2.16,1.51,3.25c0,0.77-0.03,48.45-0.18,66.29c-0.03,3.16-0.05,5.37-0.07,6.21","M19.01,19.6c6.86-1.22,18.49-3.1,21.08-3.39c1.9-0.21,3.03,0.79,3,2.46c-0.04,1.84-0.59,10.46-1.44,20.02c-0.09,1.04-0.15,2-0.15,2.69","M18.81,30.43c6.94-1.05,15.82-2.55,22.41-2.9","M17.86,42.57C26.25,41.25,33,40,40.42,39.4","M66.21,14.22c0.66,0.66,1.17,1.78,1.17,2.93c0,0.56,0.12,13.19,0.17,19.1c0.02,1.71,0.03,2.83,0.03,2.91","M68.51,16.1c6.89-1.1,19.28-3.26,21.17-3.36c1.96-0.1,3.57,1.38,3.57,2.98c0,18.78-0.26,60.28-0.26,73.89c0,11.13-6.37,2.13-8.21,0.25","M68.59,25.94c5.16-0.69,18.16-2.44,23-2.71","M69.13,36.75c6.37-0.75,15.12-2,22.15-2.53","M33.5,51.24c1.71,0.31,4.02,0.25,5.71,0.06c9.6-1.05,20.21-3.05,30.66-4.05c2.83-0.27,4.57-0.1,6,0.05","M42.71,53c0.89,0.89,1.3,2.26,1.3,3.51S44,79.31,44,83.84","M45.13,61.43c4.49-0.43,13.74-2.05,19.78-2.36","M44.81,71.67c5.72-0.67,12.31-1.92,20.12-2.95","M32.51,85.14c0.99,0.86,2.2,1.23,3.25,0.92c4.87-1.43,28.2-7.83,34.76-9.39","M64.84,49.66c0.62,0.63,1.05,1.71,1.05,2.99c0,0.66,0.12,27.55,0.15,39.1c0.01,1.88,0.01,3.36,0.01,4.25"],"n":[[10.5,26.5],[19.5,16.5],[21.5,27.13],[21.5,39.13],[59.5,21.5],[69.5,12.5],[71.5,23.5],[71.5,34.63],[26.25,53.5],[33.5,61.5],[47.5,58.5],[47.5,68.5],[23.5,92.5],[56.5,55.5]]},"話":{"p":["M24.99,14c2.36,1.5,6.1,6.17,6.7,8.5","M11.37,32.83c1.41,0.42,3.07,0.29,4.51,0.17c8.29-0.7,16.95-1.9,23.59-2.81c1.28-0.17,3.22,0.11,3.87,0.23","M17.78,47.06c1.05,0.32,2.15,0.35,3.23,0.29c4.11-0.23,10.69-1.59,14.43-1.97c1.31-0.13,2.68-0.13,4.04-0.13","M18.58,59.33c1.2,0.36,2.8,0.13,4.04,0.08c3.71-0.16,8.38-0.79,12.92-1.36c1.43-0.18,2.85-0.34,4.3-0.08","M17.4,71.9c0.81,0.68,1.33,1.82,1.49,2.87c0.73,4.61,1.4,8.31,2.2,13.18c0.22,1.33,0.43,2.62,0.63,3.8","M19.64,73.54c6.67-1.14,13.31-2.75,19.46-3.66c1.85-0.27,2.96,1.26,2.7,2.51c-0.89,4.19-2.46,8.16-4.05,14.07","M22.49,89.55c4.76-0.55,8.86-1.17,14.02-1.72c0.93-0.1,1.91,0.04,2.97-0.09","M81.75,13.75c-0.12,1.25-0.79,2.39-1.66,3.06c-4.84,3.69-15.34,9.94-29.34,14.94","M45.39,45.8c1.55,0.34,4.36,0.62,6.73,0.34C62.8,44.9,76.37,43.07,91,42.23c2.28-0.13,4.49-0.01,6.75,0.29","M68.87,27.19c1.4,1.4,1.85,3.06,1.85,4.88c0,1.44-0.21,28.18-0.21,35.16","M52.07,67.83c0.93,1.17,1.22,1.76,1.35,2.34c1.38,6.2,2.13,12.33,3.08,20.33c0.13,1.14,0.27,2.31,0.42,3.53","M54.62,69.29c12.9-1.37,25.41-2.73,32.68-3.31c2.94-0.24,3.79,2.4,3.37,3.8c-1.47,4.87-3.03,11.64-5.04,18.35","M56.64,91.74c7.5-0.57,16.99-1.13,27.14-1.93c1.37-0.11,2.75-0.22,4.13-0.34"],"n":[[17.5,14.63],[3.5,34.63],[10.67,48.13],[10.5,61.63],[10.68,78.5],[20.5,70.63],[25.5,85.5],[72.5,13.5],[47.25,43.5],[59.5,36.5],[45.5,78.5],[53.5,66.5],[60.5,88.5]]},"読":{"p":["M22.38,14.75c2.25,1.63,5.81,6.71,6.37,9.25","M10.37,33.08c1.61,0.48,3.62,0.35,5.27,0.14c5.96-0.76,13.52-1.42,20.1-2.38c1.5-0.22,3.09-0.43,4.6-0.16","M16.23,46.31c1.17,0.37,2.73,0.18,3.93-0.01c3.99-0.62,8.33-1.2,11.58-1.97c1.35-0.32,3.26-0.58,4.65-0.58","M16.73,58.58c1.02,0.35,2.46,0.15,3.53,0.04c3.8-0.4,9.57-1.17,12.55-1.77c1.45-0.29,2.94-0.48,4.22-0.14","M15.64,70.4c0.71,0.61,1.08,1.37,1.12,2.29c0.79,3.76,1.71,9.85,2.52,15.05c0.16,1.05,0.32,2.06,0.48,3","M17.75,72.05c6.09-0.91,11.59-1.7,17.42-2.67c1.7-0.28,2.73,1.3,2.49,2.58c-0.85,4.46-1.61,6.91-2.88,12.78","M20.47,88.3c4.06-0.46,7.76-1.19,12.79-1.92c0.92-0.13,1.88-0.26,2.9-0.39","M46.37,26.71c2.31,0.59,4.67,0.42,7,0.15c9.97-1.14,21.82-2.23,29.77-3.06c2.36-0.25,4.38-0.21,6.71,0.14","M65.76,13.25c1.06,1.06,1.59,2.08,1.59,3.25c0,8.5-0.07,17.03-0.19,20.46","M52.53,38.58c2.22,0.42,4.15,0.3,5.98,0.08C64,38,71.21,37.1,78,36.47c1.61-0.15,3.63-0.29,5.23,0.04","M46.14,48.1c-0.11,3.93-1.7,12-2.6,14.35","M47,49.96c11.42-1.27,28-3.71,41.35-4.28c9.15-0.39,0.43,7.14-0.74,8.35","M59.49,59.25c0.5,1.52,0.71,3.09,0.29,4.83c-2.76,11.61-6.54,22.94-15.26,30.61","M71.64,56.26c1.11,1.24,1.65,2.67,1.69,4.37c0.11,4.62-0.13,16.99-0.13,24.62c0,9.5,0.8,10.52,11.3,10.52c11,0,11.38-1.02,11.38-7.31"],"n":[[15.5,15.5],[3.75,34.63],[9.5,48.13],[9.5,61.63],[8.5,76.63],[18.5,69.5],[22.5,85.5],[45.5,24.5],[58.5,13.5],[42.5,36.5],[37.5,51.5],[46.5,46.63],[49.5,65.5],[76.5,63.5]]},"書":{"p":["M30.74,20.63c2.01,0.49,3.84,0.58,5.91,0.39c9.45-0.89,28.54-2.97,37.54-3.64c2.92-0.22,4.18,1.24,3.66,3.55c-0.4,1.76-2.56,9.62-3.88,16.56","M11.89,32.34c3.17,0.66,5.87,0.47,9.58,0.19c20.16-1.52,48.41-3.9,67.91-4.64c4.08-0.16,7.07,0.26,8.91,0.59","M29.86,41.38c1.64,0.49,3.39,0.52,4.84,0.44c9.67-0.57,27.55-2.07,37.43-2.85c1.93-0.15,3.14-0.08,4.59,0.07","M30.04,52.06c1.47,0.26,3.65,0.54,5.12,0.43c12.34-0.98,25.59-2.23,36.78-3.31c2.43-0.23,4.41-0.19,5.63-0.07","M17,63.44c2,0.58,5.67,0.57,7.66,0.41c20.78-1.7,42.92-3.93,61.09-4.48c3.33-0.1,5.33,0.15,6.99,0.42","M52.69,9.52c1.33,1.33,1.95,2.98,1.95,4.71c0,5.67,0.22,33.72,0.31,45.77","M31.25,71.75c0.43,0.46,1.24,1.44,1.43,2.7c1.11,7.42,2.22,14.33,3.18,20.74c0.18,1.2,0.34,2.38,0.49,3.57","M33.75,73.75c14.98-2.05,36.1-3.71,44.41-4.26c3.33-0.22,5.09,1.76,4.6,4.33c-0.99,5.22-2.01,11.55-3.81,19.41c-0.3,1.31-0.74,2.55-1.15,3.72","M35.5,83.75C46.79,83.03,65.75,81.5,80.25,81","M37.25,95.25c10.7-0.68,26.5-1.38,40.5-2"],"n":[[23.5,21.5],[4.5,33.5],[22.5,41.5],[21.75,52.5],[9.5,64.5],[42.5,10.5],[23.5,77.5],[35.5,70.5],[38.5,81.5],[38.5,92.5]]},"食":{"p":["M52.75,10.5c0.11,0.98-0.19,2.67-0.97,3.93C45,25.34,31.75,41.19,14,51.5","M52.75,16.25c5.09,4.8,25.71,19.61,33.7,24.9c2.68,1.78,5.37,2.79,8.55,3.35","M52.25,29.25c1,1,1.5,2.25,1.5,3.5c0,2,0,3,0,5.5","M38,40c0.83,0.47,2.19,1,3.86,0.83c9.39-0.96,21.95-2.76,23.25-2.84c1.67-0.1,3.14,0.88,3.11,2.53C68.2,41.8,67,53.25,66.34,62.4c-0.07,0.94-0.13,1.36-0.13,1.99","M40.83,51.73C47.25,51.25,59.5,50,66,49.75","M40.69,63.9c7.04-0.52,16.55-1.62,24.6-2.04","M38.25,40.25c1.12,1.12,1.5,2.62,1.5,4c0,9.12,0,43.62,0,47.25c0,4,1,4.88,4.12,2.88c2.93-1.87,6.75-5.25,10.88-8.38","M74,64c0.25,1.25,0.09,2.57-0.75,3.5c-3.5,3.88-4.5,4.88-7.25,7.5","M51.5,71C55.75,71,77,90,81,92.75c2.49,1.71,4.62,2.62,7.5,3.5"],"n":[[44.25,10.5],[61.5,19.63],[51.5,26.5],[43.5,37.5],[43.5,49.63],[43.5,61.63],[32.25,51.13],[77.5,63.13],[48.5,78.5]]},"休":{"p":["M35,16.5c0.25,1.75,0.25,4.25-0.88,6.8C28.91,35.01,22.37,46.02,10.5,60.29","M26.28,42.5c0.72,1.25,1.26,3.48,1.26,4.75c0,12.75-0.07,29.88-0.26,42.25c-0.02,1.54-0.04,2.97-0.04,4.25","M37.65,38.83c2.45,0.97,5.18,0.75,7.73,0.54c11.76-0.97,24.94-3.35,37.49-4.01c2.65-0.14,5.39-0.22,7.99,0.39","M61.43,14c0.82,0.75,1.87,2.12,1.87,3.7c0,8.8,0.05,53.72-0.12,72.05c-0.03,2.88-0.06,4.91-0.08,5.75","M62.43,38.32c0,2.18-1.1,4.31-1.9,6.04C54.57,57.4,44.96,71.84,35,78.75","M64.12,38.08c4.45,8.37,16.21,25.33,24.99,33.19c1.96,1.76,4.35,4.18,6.9,5"],"n":[[25.5,15.5],[20.5,58.5],[38.5,36.5],[52.5,14.5],[50.5,49.5],[73.5,48.5]]},"何":{"p":["M32.5,13.75c0.23,2.1-0.19,3.81-0.8,5.66c-3.95,11.84-9.67,23.37-20.45,37.34","M26.76,36.5c1.24,1.5,1.54,3.04,1.54,5.5c0,9.46-0.13,30.79-0.17,44.62c-0.01,2.6-0.01,4.94-0.01,6.88","M38.88,26.64c1.74,0.5,4.68,0.67,6.41,0.5c13.21-1.27,33.84-4.77,46.26-5.86c2.88-0.25,4.63,0.24,6.08,0.49","M40.87,44c0.75,0.75,1.26,1.62,1.36,2.21c0.67,4.06,1.44,10.16,2.25,16.3c0.27,2.04,0.26,2.01,0.47,3.75","M43.27,45.6c6.28-1.17,15.14-2.97,19.73-3.72c3.13-0.51,4.4,0.31,3.68,3.51c-0.86,3.86-2.49,10.33-3.28,14.14","M45.59,63.17c3.71-0.39,9.45-1.24,14.45-1.85c1.89-0.23,3.82-0.47,5.75-0.69","M83.25,24.75c1,1,1.74,2.18,1.81,4.99c0.33,13.52-0.21,56.44-0.21,61.04c0,10.71-6.35,2.71-9.18-0.77"],"n":[[24.5,13.5],[20.5,55.5],[42.75,24.5],[35.5,52.63],[44.25,42.13],[48.75,59.5],[76.5,34.63]]},"車":{"p":["M26,26c2.85,0.69,6.1,0.14,8.98-0.1c11.09-0.93,25.8-2.64,38.89-3.51c2.68-0.18,5.22-0.16,7.88,0.23","M27.5,37.92c0.81,0.5,1.83,2.39,1.98,3.05c0.85,3.73,1.83,11.31,2.95,18.54c0.32,2.09,0.41,3.2,0.75,5.24","M30.36,39.49c14.52-1.61,36.14-4.11,47.63-4.5c3.46-0.12,4.17,1.57,4.03,3.08c-0.42,4.32-2.01,13.81-3.5,20.19c-0.21,0.89-0.51,1.87-0.76,3","M32.5,51.25c13.75-1.5,34.25-3.75,47-4.25","M34.25,63.25C46,61.62,65,59.75,77,59.25","M16,77.86c3.62,0.89,7.38,0.77,10.63,0.39c18.51-2.14,39.85-4.55,57.12-5.45c3.05-0.16,6.5-0.05,9.5,0.63","M52.5,11.51c1.36,1.36,2.06,2.78,2.14,6.02c0.03,1.07-0.07,48.79-0.19,70.7c-0.02,4.27-0.05,7.36-0.07,8.65"],"n":[[17.25,26.5],[20.25,45.13],[33.0,36.28],[35.5,48.13],[35.5,60.13],[6.75,80.5],[43.5,11.5]]},"会":{"p":["M52.25,14c0.25,2.28-0.52,3.59-1.8,5.62c-5.76,9.14-17.9,27-39.2,39.88","M54.5,19.25c6.73,7.3,24.09,24.81,32.95,31.91c2.73,2.18,5.61,3.8,9.05,4.59","M37.36,50.16c1.64,0.34,4.04,0.36,4.98,0.25c6.79-0.79,14.29-1.91,19.66-2.4c1.56-0.14,3.25-0.39,4.66,0","M23,65.98c2.12,0.52,4.25,0.64,7.01,0.3c13.77-1.71,30.99-3.66,46.35-3.74c3.04-0.02,4.87,0.14,6.4,0.29","M47.16,66.38c0.62,1.65-0.03,2.93-0.92,4.28c-5.17,7.8-8.02,11.38-14.99,18.84c-2.11,2.25-1.5,4.18,2,3.75c7.35-0.91,28.19-5.83,40.16-7.95","M66.62,77.39c4.52,3.23,11,12.73,13.06,18.82"],"n":[[44.25,10.63],[60.75,21.13],[39.75,46.63],[23.25,63.13],[33.75,76.63],[69.75,76.63]]},"分":{"p":["M41.12,19.38c0.25,1.24-0.44,3.01-1.1,4.08C34.31,32.72,27.13,40.62,13,51.25","M54.69,13.75c7.56-0.12,20.68,19.17,29.41,25.95c3.07,2.39,6.02,4.05,10.4,5.3","M29.35,55.37c2.42,0.83,4.97,0.75,7.42,0.37c11.06-1.7,28.87-5.3,34.1-5.76c3.69-0.33,5.08,1.48,4.88,3.77c-0.54,6.05-5.94,29.03-10.5,36.3c-4.99,7.96-5.74,4.21-9.84-0.49","M49.12,57.25c0.15,1.49,0.06,2.72-0.56,4.08C43.5,72.5,35.75,82,22.5,90.75"],"n":[[32.5,19.5],[50.5,11.5],[30.5,52.5],[39.5,65.5]]},"口":{"p":["M22.25,33.25c1.25,1.25,2,2.88,2.26,4.43c1.16,7.03,3.15,23.61,4.68,37.85C29.46,78.09,29.73,80.6,30,83","M25.29,35.67c17.46-2.17,41.59-5.04,55.49-5.93c3.94-0.25,6.33,2.72,5.72,5.14c-2.25,8.87-6.62,26.5-9,38.87","M30.25,77.75c10.5-0.5,30.53-2.3,44.99-3.04c2.05-0.11,3.99-0.18,5.76-0.21"],"n":[[15.5,40.5],[28.5,30.5],[34.5,72.5]]},"古":{"p":["M11.25,43.25c2.75,0.62,5.54,0.83,9.53,0.5c23.85-2,49.47-4.12,67.35-4.75c4.02-0.14,6.87,0,9.12,0.5","M52.41,12.5c1.42,1.42,2.13,3.25,2.13,5.06c0,17.05-0.14,39.31-0.14,48.94","M31,67.77c1.12,1.12,2,2.73,2.24,4.48c0.61,4.43,1.87,12.12,3.22,20.93c0.2,1.31,0.39,2.59,0.57,3.83","M33.77,69.3c11.97-1.17,36.4-3.39,42.99-3.81c3.74-0.24,5.11,1.39,4.26,4.71c-1.18,4.63-3.81,13.6-5.23,20.06","M37.88,94.42c7.81-0.36,23.99-1.88,35.14-2.65c1.87-0.13,3.61-0.24,5.18-0.32"],"n":[[3.75,40.63],[47.25,7.63],[23.25,75.13],[36.75,64.63],[42.75,90.13]]},"多":{"p":["M45.82,11.92c0.18,1.08-0.22,2.3-0.66,3.01C42.5,19.25,37,26.33,28.5,31.25","M48.24,16.65c1.38,0.22,3.15,0.08,4.79-0.12c5.59-0.66,9.72-1.28,14.9-2.3c3.15-0.62,4.07,1.15,3.01,3.46c-4.46,9.74-24.82,31.44-44.28,37.66","M40,28.25c2.67,1.56,7,6.5,7.75,9","M58.5,42.25c0.25,1.5-0.11,2.78-0.48,3.6C55.25,52,48.75,59.5,33.75,68.5","M60.42,48.62c1.58,0.13,3.01,0.09,4.6-0.09c5.86-0.66,9.23-1.16,13.48-2.03c3.13-0.64,4.62,1.62,3.48,4.09c-5,10.79-23.61,34.91-54.73,48.16","M48.25,63c2.93,1.73,7.67,7.22,8.5,10"],"n":[[38.5,12.5],[51.75,13.63],[44.5,28.5],[49.5,49.5],[64.5,45.5],[53.5,63.13]]},"安":{"p":["M53.06,13.73c0.92,0.92,1.63,2.6,1.6,3.75c-0.09,3.62-0.09,7.03-0.09,10.33","M26.67,28.85c0,3.6-3.32,13.5-4.83,15.9","M27.53,30.96c12.72-1.58,40.97-4.21,54.14-4.86c9.82-0.48,1.45,6.65-2.17,9.9","M49.87,36.87c0.51,1.45,0.52,3.55,0,5.32c-2.74,9.22-7.03,20.09-13.85,30.42c-1.43,2.17-0.76,2.95,1.26,3.14c8.23,0.75,21.61,4.5,33.74,11.77c4.36,2.61,8.24,5.98,10.24,9.48","M70,50c0.38,1.48,0.22,3.46-0.26,5.13c-3.88,13.52-17.45,34.6-43.24,42.49","M15.13,60.22c2.85,0.74,6.22,0.42,9.12,0.2c11.33-0.85,40.73-4.55,64.72-4.64c2.27-0.01,6.19,0.33,8.03,0.96"],"n":[[44.5,14.5],[18.75,34.63],[30.5,27.5],[42.5,39.13],[64.5,45.5],[7.5,61.5]]},"少":{"p":["M53.46,14c0.9,0.9,1.76,2.23,1.76,4.33c0,12.04-0.01,37.2-0.01,40.65c0,9.77-6.71,2.04-8.21,1.17","M36.65,29.04c0.12,1.26-0.02,2.17-0.58,3.32c-2.85,5.83-11.53,15.7-18.65,20.56","M77,30c7.23,2.73,16.13,9.04,19.25,14.5","M76.75,41c0.14,1.34,0.06,3.54-0.79,5.39C68.67,62.17,49.7,86.63,24,98"],"n":[[45.5,14.5],[27.5,28.5],[67.5,30.5],[68.5,42.5]]},"店":{"p":["M56.81,11.13c1.28,1.28,2.01,2.74,2.01,4.15c0,0.79,0.08,4.65-0.07,9.46","M25.63,27.23c2.62,0.77,4.72,0.67,6.39,0.54C48,26.5,63.11,24.75,84.3,23.04c2.76-0.22,4.44,0.26,5.83,0.53","M28.99,28.5c0.88,0.88,1.18,2,1.16,3.38C29.88,54.88,27.25,78.75,14.5,91","M57.87,32.88c0.93,0.93,1.62,2.62,1.62,4.09c0,3.03-0.21,27.9-0.21,32.77","M60.28,50.84c8.22-0.96,16.22-1.96,22.11-2.82c1.04-0.15,2.96,0,3.8,0.21","M39.49,71.71c1,0.98,1.37,1.56,1.64,3c1.24,6.54,2.21,13.16,3.22,20.24c0.17,1.21,0.33,2.37,0.48,3.45","M41.78,73.18c12.31-1.73,32.97-3.68,39.91-4.33c3.3-0.31,4.47,2.39,4.16,3.79c-1.04,4.67-3.04,13.25-4.41,18.9","M45.8,95.62C51.66,95,67.7,93.74,78,92.83c1.96-0.17,3.7-0.32,5.11-0.44"],"n":[[48.5,12.13],[28.5,24.5],[22.5,37.5],[48.5,37.63],[63.5,46.63],[33.5,79.5],[42.5,69.13],[48.5,92.5]]},"手":{"p":["M61.48,11.5c0.02,1-0.61,1.88-1.67,2.9c-3.27,3.15-13.69,8.23-28.57,11.85","M26.38,42.92c1.8,0.46,3.61,0.67,5.68,0.38C46,41.38,58.4,39,71.37,37.75c1.92-0.19,4.62-0.38,7.25,0.04","M13.27,62.87c2.71,0.63,4.86,0.6,7.22,0.38c22.63-2.12,46.13-5.62,67.7-7c2.01-0.13,4.83,0,7.46,0.37","M48.88,23.55C60.38,31,62.73,63.66,57.83,89.87c-2.08,11.13-8.64,2.34-9.89,1.17"],"n":[[53.5,11.5],[17.5,45.5],[5.5,66.5],[44.5,32.5]]},"新":{"p":["M33.72,12.76c0.88,0.88,1.53,2.49,1.53,4.35c0,2.63,0.01,1.9,0.02,9.04","M18.32,28.69c1.19,0.11,2.61,0.17,3.79,0.03c7.4-0.84,18.02-2.59,25.62-3.22c1.98-0.16,3.19-0.03,4.18,0.02","M23.62,34.38c3.39,4.82,4.03,8.08,4.34,11.36","M45.59,29.5c0.62,1.09,0.38,2.59-0.08,3.75c-1.65,4.12-4.74,10.59-5.88,12.61","M14.17,50.95c1.78,0.27,3.57,0.27,5.34,0.05c7.96-1.02,21.06-2.74,29.12-3.36c1.96-0.15,3.91-0.03,5.87,0.11","M16.76,63.42c0.83,0.22,3.05,0.44,5.23,0.18c8.88-1.09,17.01-2.34,26.08-3.01c2.2-0.16,2.76-0.23,4.13,0","M34.38,51c1.12,1.12,1.5,2.75,1.5,4.22c0,1.31-0.15,24.25-0.25,34.78c-0.02,2.8-0.05,4.69-0.06,5","M34.25,62.84c0,1.41-0.35,2.47-0.87,3.37c-4.25,7.45-12.94,17.12-19.63,21.04","M39.25,68.5c4.71,2.98,7.9,5.97,9.49,8.43","M82.74,17.44c-0.12,0.93-0.46,2.3-1.27,3.21C76.25,26.5,70.5,30.62,61.69,35.7","M59.2,35.14c0.83,0.83,1.53,2.28,1.53,3.96c0,29.15-2.36,38.52-8.98,48.4","M62.89,47.36c1.98-0.11,3.36-0.31,4.54-0.48c7.82-1.13,18.82-2.38,26.29-3.3c1.18-0.15,3.25-0.17,3.99,0","M80.32,48.54c0.95,0.95,1.59,2.21,1.59,3.8c0,0.93,0.24,27.72,0.16,40.16c-0.02,2.33-0.04,4.17-0.06,5.25"],"n":[[26.25,13.5],[10.5,29.5],[17.5,39.5],[37.5,35.5],[6.75,52.63],[9.5,66.5],[28.5,59.5],[21.5,73.5],[45.5,70.5],[71.5,18.5],[50.5,42.13],[64.5,44.5],[71.5,56.5]]},"目":{"p":["M29.75,19.05c1.35,1.35,1.86,3.21,1.86,5.47c0,1.77,0.19,42.37,0.06,60.23c-0.04,4.91-0.06,8.11-0.06,8.36","M32.54,21.39c10.92-1.23,38.33-4.11,41.42-4.38c3.25-0.28,5.54,1.25,5.54,4.18c0,8.95-0.26,39.93-0.26,64.82c0,3,0.01,3.75,0.01,6","M33.05,43.64c12.45-1.51,34.83-3.51,45.18-4.09","M32.9,65.95C44.25,65,66,62.88,77.72,62.56","M33,90.5c9.75-0.5,33.25-2.5,44.79-2.53"],"n":[[22.5,26.5],[36.5,17.5],[37.5,39.5],[37.5,62.0],[37.5,86.0]]},"社":{"p":["M29.5,15.25c3.41,2.06,6.75,4.75,10,8.75","M15.5,39c2,0.75,3.05,0.8,5.55,0.17c6.2-1.55,15.6-4.05,17.7-4.67c2.5-0.75,4.46,1.23,3,3.5c-4.75,7.38-13.88,18.62-25,28.75","M30.82,55.37C32,56.5,32.21,58,32.21,59.94c0,8.57-0.15,21.05-0.3,29.06c-0.06,3.28-0.12,5.81-0.12,7","M36.25,54.5c3.67,2.41,7.6,6.03,10.75,10.25","M52.13,52.03c1.49,0.39,4.23,0.31,5.71,0.14c7.92-0.91,19.17-2.04,28.02-2.68c2.48-0.18,3.97-0.07,5.22,0.13","M69.31,17.87c1.23,1.23,1.81,3.13,1.81,5.13c0,14.25,0.13,62.57,0.13,63.07","M42.25,88.97c1.92,0.55,5.44,0.76,7.36,0.55c12.39-1.39,28.51-3.64,41.04-4.03c3.2-0.1,6.09,0.14,7.72,0.79"],"n":[[21.75,13.63],[8.5,40.5],[24.75,68.5],[38.5,53.5],[50.5,48.13],[59.5,17.5],[40.5,85.63]]},"空":{"p":["M52.29,12c0.96,0.75,1.7,2,1.7,3.64c0,3.36-0.08,7.61-0.08,10.67","M27.07,27.75c0,3.34-1.57,8.5-4.63,15.25","M27.65,30c18.85-2.75,40.6-5.12,52.95-5.75c9.9-0.5,4.15,5-0.6,8.75","M41.51,39c0.24,1.5-0.01,2.38-0.67,3.76C38.17,48.4,33.38,55.88,25,61.25","M59.76,32.97c0.94,1.02,1.43,2.47,1.49,4.03c0.12,3.47,0.06,6.75,0.06,9.48c0,5.77,1.69,7.33,11.45,7.33c5.5,0,10.54-1.04,12.25-1.56","M32.29,68.97c2.46,1.03,5.63,0.46,7.97,0.22c7.7-0.76,18.13-2.01,27.36-2.76c2.53-0.21,5.16-0.53,7.62,0.32","M53.08,70.45c0.67,0.8,0.96,2.05,0.96,3.5c0,5.56-0.1,14.66-0.1,16.3","M19.5,92.55c3.17,1.27,6.19,1,9.52,0.7c13.57-1.2,37.71-3.53,54.11-4.35c3.19-0.16,6.33-0.28,9.37,0.9"],"n":[[43.5,10.93],[20.75,28.13],[31.25,25.63],[33.5,39.13],[50.5,37.93],[25.0,71.5],[45.5,78.5],[11.25,93.5]]},"立":{"p":["M51.51,15c1.43,1.43,2.24,3.25,2.24,5.81c0,4.06,0,9.56,0,13.69","M22,37.86c2.62,0.51,4.75,0.34,7,0.16c11.38-0.9,36.13-3.4,50.65-4.26c2.38-0.14,4.86-0.01,6.86,0.4","M32,49c4.75,9.75,8.25,22.5,9.5,31.5","M74,39c0.75,1.38,0.81,3.29,0.5,4.5c-2.88,11.12-8.5,30.38-12.75,42","M15.25,88.8c2.33,0.45,5.89,0.53,7.82,0.39c18.3-1.32,40.31-1.94,64.83-2.75c3.24-0.11,6.14,0.05,8.47,0.88"],"n":[[42.75,15.5],[13.5,38.5],[24.25,49.5],[64.75,44.63],[7.5,91.5]]},"耳":{"p":["M20.25,20c3.03,0.85,6.17,0.58,9.24,0.21c14.62-1.76,31.45-3.95,48.12-5.06c3.33-0.22,6.59-0.2,9.89,0.35","M36.68,22.5c1.1,1.1,1.64,2.71,1.64,4.73c0,1.6-0.33,40.02-0.33,41.52","M39.5,35.5c6.75-0.88,24-2.75,32.25-3.25","M39.25,51.25c7-0.5,24.62-2.75,32.25-3","M17.25,71c0.75,1.12,2.01,1.81,3.75,1.5c7-1.25,48-8.75,58.75-10.75","M71,18.5c1,1,1.75,2.5,1.75,4.25c0,1.05,0.18,44.73,0.23,64.75c0.01,3.74,0.02,6.64,0.02,8.25"],"n":[[12.5,21.5],[29.5,30.5],[43.5,31.5],[43.5,48.0],[8.5,76.5],[64.5,25.5]]},"花":{"p":["M17,29.77c3,0.73,6.35,0.54,9.37,0.29c16.22-1.35,36.31-4.64,56.76-4.79c2.4-0.02,4.77,0.04,7.12,0.51","M32.25,16c1.25,0.5,2.25,1.62,2.5,2.75c1.33,5.97,4.86,19.92,5,20.75","M71.25,12.5c0.42,1.18,0.47,3.05,0,4.5c-2.19,6.77-6.14,19.12-6.75,20.75","M38.25,48.25c0.25,1.75-0.37,3.31-0.98,4.44C33.25,60,24.8,69.67,19.5,74.5","M30.75,65.5c0.75,1,1.12,1.97,1.12,3c0,6.64-0.08,16.47-0.11,24c-0.01,1.96-0.01,3.82-0.01,5.5","M84.25,50.25c-0.12,1.62-0.84,2.87-2,3.75c-4.62,3.5-11,6.75-19,9.75","M58.25,43.75c1.06,1.06,1.5,2.5,1.5,4.75c0,2.96-0.22,20.59-0.22,31.25C59.53,93,63,94.15,77,94.15c16.25,0,18-2.65,18-11.15"],"n":[[9.5,30.13],[22.5,15.5],[62.5,12.5],[28.5,48.5],[24.5,78.5],[74.5,49.5],[50.5,44.5]]},"言":{"p":["M48.38,11.25c4.38,2.5,8.88,7.75,10.38,11.5","M14.88,33.98c2.52,0.54,6.91,0.76,9.42,0.54c22.95-2.02,40.82-4.02,59.99-4.73c4.2-0.16,6.73,0.26,8.83,0.53","M38.63,46.65C40,47,41,47,42.45,46.88c7.06-0.6,18.6-2.27,22.81-2.6c1.86-0.15,3.36-0.15,4.74,0.22","M37.88,61.4c1.5,0.23,2.75,0.35,4.16,0.23c7.68-0.67,20.23-2.28,24.8-2.85c2.16-0.27,3.66-0.15,5.17,0.22","M37,74.75c0.81,0.81,1.4,1.76,1.53,2.77c0.85,6.73,1.9,11.43,2.89,18.45c0.18,1.24,0.35,2.43,0.54,3.53","M39.53,76.74c9.24-1.7,22.59-3.37,30.29-4.25c2.21-0.25,3.55,1.17,3.24,2.32c-0.69,2.52-3.74,12.7-4.94,16.98","M42.2,95.16c6.19-0.53,16.55-1.39,25.32-2.22c1.33-0.13,2.73-0.12,3.95-0.12"],"n":[[41.25,12.13],[6.75,36.13],[30.75,46.63],[29.25,63.13],[30.5,82.63],[39.5,73.63],[44.5,91.63]]},"買":{"p":["M20.5,14.64c0.49,0.49,1.44,1.59,1.66,2.43c1.09,4.17,1.51,6.88,2.4,11.91c0.2,1.15,0.39,2.26,0.55,3.26","M23.25,16.2c15.2-1.38,58.15-3.72,64.01-4.22c2.74-0.23,4.12,1.39,3.32,3.95c-1.08,3.44-1.82,5.56-3.62,10.4c-0.38,1.02-0.87,1.99-1.32,2.94","M43.25,16.5c0.75,0.75,0.68,1.25,0.85,2.27c0.6,3.64,1.21,7.47,1.4,9.23","M66.25,14.5c0.5,0.75,0.42,2.03,0.29,3.01c-0.54,4.37-0.79,6.62-1.29,9.24","M26.3,30.62c8.83-0.74,51.2-3.49,59.17-3.65","M34.7,38.87c1.09,1.09,1.57,2.82,1.57,4.01c0,1.2,0.07,32.68,0.07,33.28s-0.07,2.47-0.07,3.8","M37.02,40.77c8.15-0.63,32.05-3.03,34.84-3.03c2.89,0,4.19,1.26,4.19,3.7c0,2.44-0.08,19.9-0.06,33.08c0,1.35,0.04,2.86,0.04,4.34","M37.53,52.38c5.97-0.26,31.44-2.43,37.25-2.43","M37.5,64.75C46.25,64,65,62.5,74.59,62.1","M37.76,76.86c8.24-0.48,27.49-1.73,36.87-2.04","M43.77,83c0.23,1.5-0.38,2.82-1.5,3.83C38.75,90,30.5,95.5,21.5,99","M69.84,83.97C75,87.91,80.38,94.38,82.5,98.5"],"n":[[14.5,22.5],[24.5,13.5],[37.5,24.5],[59.5,22.5],[27.5,27.5],[28.5,47.5],[38.5,39.13],[39.5,49.63],[39.5,61.63],[39.5,73.63],[28.5,88.63],[57.5,87.5]]},"足":{"p":["M29.75,18.99c0.82,0.82,1.43,1.68,1.66,2.33c1.15,3.39,3.44,13.48,4.61,18.68c0.34,1.51,0.59,2.61,0.68,3","M31.56,19.63c12.09-1.87,34.1-5.01,40.27-5.14c2.89-0.06,3.98,2.41,3.7,3.88c-0.73,3.84-3.94,15.23-4.51,17.27","M37.25,40.74c7.07-0.43,20.75-2.48,31.53-3.73c1.71-0.2,3.34-0.14,4.86-0.32","M52.75,41c0.81,0.81,1.4,1.75,1.4,3.62c0,5.11,0.37,32.49,0.35,33.88","M55.75,59.25C56.94,59.25,66.25,57.75,73.54,56.53C75.08,56.27,76.53,56.25,77.75,56.25","M36.49,55c0.13,1.5,0.14,3.05-0.2,4.35c-2.04,7.78-10.16,24.15-17.79,30.9","M33.25,70.75C41.75,72.12,67,87.38,82,92.5c2.94,1,6.85,1.68,9.75,2"],"n":[[22.5,25.5],[32.5,15.5],[39.5,36.5],[46.5,49.5],[57.5,55.5],[27.5,55.5],[35.25,81.5]]},"週":{"p":["M45.93,17.66c1.02,1.02,1.67,2.55,1.67,4.3c0,21.04,2.53,45.54-8.1,58.79","M48.49,18.95c9.79-1.25,32.29-4.39,33.41-4.45c4.34-0.24,5.42,1.26,5.42,5.64c0,1.93,0.17,52.16,0.17,56.6c0,9.53-5.28,4.86-8.4,1.69","M55.43,31.42c0.83,0.25,2.88,0.54,3.72,0.51c4.54-0.18,13.51-1.92,16.84-2.23c1.39-0.13,2.22-0.07,2.91,0.03","M65.84,22.3c0.99,0.99,1.51,2.32,1.51,3.39c0,3.19-0.07,10.44-0.07,16.81","M53.61,44.53c1,0.35,2.64,0.41,4.31,0.23C65,44,70.38,43.38,77.01,42.4c1.84-0.27,3.25-0.4,4.81-0.26","M56.17,53.75c1.08,0.75,1.6,2.01,1.71,2.97c0.5,4.53,1.05,6.63,1.48,10.27c0.17,1.46,0.3,2.58,0.34,2.94","M58.6,55.4c5.86-1.39,13.69-2.83,16.29-3.02c1.73-0.13,2.48,1,2.28,2.58c-0.38,2.92-1.34,5.94-2.12,9.61","M60.65,67.64c2.32-0.44,8.3-1.1,13.1-1.63c1.43-0.16,2.69-0.28,3.61-0.34","M20.71,19c3.1,1.41,8.02,5.8,8.79,8","M13.25,54.95c2.25,0.92,4.29,0.84,5.25,0.48c2.5-0.93,8.31-4.06,9.75-4.68c2.88-1.24,4.14,0.9,1.5,3.78c-6.38,6.98-6,8.23-0.75,14.1c1.83,2.04,2.03,3.44-1.5,6.12c-5.25,4-7.5,5.75-10.75,8.5","M13.75,85.75c4.12-0.88,10.41-0.97,15-0.5c7.25,0.75,29.97,5.13,34.5,6c13,2.5,21.25,4.5,30.25,2.75"],"n":[[39.75,28.63],[53.25,13.63],[54.75,28.63],[69.75,24.13],[51.75,40.63],[50.25,66.13],[60.75,54.13],[62.25,64.63],[11.25,16.63],[0.75,52.63],[2.25,85.63]]},"道":{"p":["M49.38,14.88c2.61,1.78,6.73,7.3,7.38,10.06","M77.25,12.5c0.06,0.84-0.03,1.66-0.37,2.42c-1.38,3.08-3.38,6.7-6.63,10.2","M42.06,32.6c1.75,0.45,4.97,0.38,6.7,0.2c9.99-1.05,25.86-2.93,36.82-3.2c2.91-0.07,4.8,0.15,6.12,0.44","M64.26,33.62c0.25,0.1-0.23,1.75-0.39,2.04c-1.03,1.93-2.08,4.55-4.5,7.09","M51.06,43.52c0.77,0.77,1.13,1.71,1.13,2.82c0,0.9-0.1,22.98-0.06,31.9c0.01,2.08,0.03,3.45,0.06,3.66","M53.01,45.09c6.24-0.71,22.66-2.75,24.6-2.88c1.96-0.14,3.35,0.55,3.35,2.81c0,1.08-0.57,23.4-0.8,32.24c-0.05,2-0.09,3.28-0.12,3.43","M52.9,55.9c6.1-0.4,20.85-2.15,26.64-2.34","M53.11,67.65c6.85-0.47,19.47-1.75,26.13-1.75","M53.36,79.25c5.14,0,18.66-1.07,25.31-1.07","M19.75,20c3.38,1.75,8,6.12,9.5,8.75","M13,51.53c2.25,0.86,3.75,0.43,4.75,0.22s9-3.47,10.5-3.9c2.96-0.85,4.22,0.21,2.44,3.03c-6.56,10.38-6.81,8.5-0.11,14.4c2.39,2.1,2.15,3.52-0.57,5.48C25.5,74,21.75,76.25,17.5,79.04","M12.5,81.71c3.11-0.47,9.22-0.87,13.97-0.71c7.15,0.25,31.13,8.25,35.71,9.46C74.61,93.76,81.62,95.5,91,96.05"],"n":[[42.5,15.5],[69.5,13.5],[35.25,33.13],[68.25,39.13],[44.5,52.63],[51.5,42.13],[56.5,54.13],[56.46,64.63],[56.46,76.63],[8.5,20.5],[3.5,53.5],[3.5,84.13]]},"飲":{"p":["M31.53,14.5c0.06,0.73,0.24,1.94-0.12,2.92c-2.96,8.1-11.79,20.97-21.04,27.95","M33.5,19.5c5.48,2.15,11.9,6.21,15,10.75","M32.79,32.26c0.85,0.85,1.28,2.38,1.28,3.32c0,3.54-0.08,5.92-0.08,8.2","M20.01,46.32c1.61,0.8,2.86,0.43,4.86,0.03c5.87-1.17,15.18-2.91,16.08-3.04c2.3-0.32,2.98,1.17,2.77,2.63c-0.71,4.9-2.07,13.76-2.78,18.54c-0.27,1.86-0.45,3.1-0.45,3.26","M22.71,57.53c4.17-0.91,13.42-2.41,18.53-3.16","M22.37,68.85c5.51-0.98,11.63-1.73,17.21-2.47","M20.37,47.01c0.69,0.69,1.03,1.8,1.03,2.74c0,5.75-0.29,36.68-0.33,38.97C21,92.75,21.5,93.75,26,90.5c2.1-1.52,7-5,12.5-8.25","M37.25,74.25c1.59,2.03,4.09,7.46,5,11.75","M61.5,14.25c0.25,1.12,0.42,2.14,0.18,3.31C60,25.75,55.82,40.12,49,49.5","M58.22,37.74c1.9,0.39,3.14,0.18,4.51-0.14c1.67-0.39,21.21-5.25,22.76-5.6c6.75-1.5,3.5,4.5-3,11.25","M64.85,47.5c0.78,1.5,0.86,2.88,0.62,4.52C63,68.62,57.25,84.5,42.25,95.75","M65.42,60.5c3.56,6.77,15.26,21.56,22.62,29.46c1.89,2.03,3.98,4.66,6.71,5.54"],"n":[[23.25,16.63],[41.25,19.63],[31.5,29.5],[23.25,43.05],[25.5,54.13],[25.5,66.13],[14.5,55.5],[30.5,77.5],[52.5,14.5],[62.5,34.5],[54.5,53.5],[69.5,64.5]]},"駅":{"p":["M16.24,17.12c0.76,0.63,1.5,1.69,1.49,2.88c-0.04,7.8-0.57,24.25-0.67,34.5c-0.02,2.35,0.09,3.32-0.31,5.75","M18.23,18.15c4.39-0.65,17.37-2.21,22.41-2.87c1.63-0.21,3.26-0.51,4.9-0.21","M30.31,17.82c0.49,0.49,0.95,1.46,0.95,2.49c0,6.17-0.25,26.44-0.25,35.66","M18.41,32.09c5.46-0.51,16.44-2.11,21.13-2.77c1.19-0.17,3.34-0.57,4.56-0.25","M18.51,44.88c5.61-0.52,16.7-1.95,21.02-2.57c1.15-0.17,3.05-0.71,4.17-0.2","M17.74,59.65c6.17-1.41,20.29-4.04,23.68-4.63c4.33-0.76,4.19,2.81,3.95,6.45C44.7,71.81,42.59,83.13,39.75,90c-3,7.25-5.62,1.62-7.21-0.86","M9.79,73.5c0.28,6.41-0.57,12.04-0.87,13.32","M17.5,71.5c1.08,2.1,2,4.75,2.25,8.5","M25.44,68.22C26,69.25,28,72.64,28.25,76","M32.75,65.25c1.25,2.01,3.3,4.09,3.75,6.75","M55.22,20.32c1.16,0.77,2.9,0.9,4.14,0.79c7.4-0.61,19.18-2.64,21.85-2.97c3.3-0.4,4.77,1.69,4.42,3.94C84.97,26.2,83.6,34.25,82,40.32","M58.61,44.25c3.51-0.38,13.46-1.53,20.43-2.42c2.36-0.3,3.58-0.33,5.1-0.09","M56.84,21.12c0.91,0.88,1.04,2.43,1.05,3.38c0.67,41.32-3.54,54.77-10.14,66.5","M64.28,44.75c5.1,9.38,16.09,30.23,25.17,40.55c2.13,2.42,4.99,5.29,8.05,6.45"],"n":[[10.5,26.5],[16.5,14.5],[33.5,24.5],[20.25,28.63],[20.43,42.13],[20.29,55.63],[4.5,72.5],[11.25,70.5],[19.25,67.5],[24.5,65.5],[58.5,16.5],[60.5,40.63],[47.5,27.5],[71.5,54.5]]},"魚":{"p":["M48,13c0.14,1.21-0.07,2.22-0.59,3.32C45.08,21.29,37,30.31,26.25,36","M49,19.13c1.25,0.37,2.35,0.4,3.8,0.24c4.73-0.53,10.95-1.37,14.14-2.13c2.5-0.6,3.69,1.64,2.06,3.51c-4.94,5.7-9.5,11.12-14.25,17.25","M27.49,40.98c1.2,1.2,1.88,2.4,2.11,3.82c0.85,5.2,2.43,14.61,3.41,22.71c0.17,1.36,0.32,2.69,0.47,3.96","M30.27,42.78C45.25,40.62,67,37.75,78.41,37.3c3.85-0.15,5.83,1.46,5.59,3.95c-0.5,5.12-1.85,15.04-3.39,23.73c-0.2,1.15-0.41,2.25-0.61,3.27","M53.75,41.5c1,0.75,1.12,1.88,1.16,2.98C55.13,50.39,55,65.45,55,66.25","M32.47,55.61C43.5,54.38,69.88,52,81.21,51.64","M34.2,69.54c12.92-1.29,30.42-3.04,45.8-3.79","M26.25,81c0,5.25-5.75,13-7.25,14.5","M42.52,79.08c3.15,2.76,6.15,10.84,6.94,15.13","M62.37,77.83c3.15,2.76,8.15,11.34,8.93,15.63","M84.27,78.58c4.16,2.63,10.75,10.8,11.79,14.88"],"n":[[39.5,13.5],[53.5,15.13],[21.75,49.5],[34.5,39.13],[47.5,49.5],[34.0,52.63],[35.5,66.13],[20.25,79.5],[35.5,79.5],[52.5,79.5],[74.5,79.5]]}};

/* Đọc hiểu (読解) và câu sắp xếp ★ (文の組み立て) theo dạng đề JLPT N5.
   READ: l = học xong bài này thì đọc được; q = [câu hỏi, [phương án; đúng ở vị trí 0], giải thích].
   STAR: [bài, phần trước, [4 mảnh theo đúng thứ tự], phần sau, vị trí ★ (0–3), nghĩa]. */
const READ = [
  { id: 'r1', l: 5, t: 'Tự giới thiệu', kind: 'Đoạn văn ngắn',
    text: '私（わたし）は ナムです。ベトナム人（じん）です。ガス会社（がいしゃ）の 社員（しゃいん）です。毎朝（まいあさ） 6時（ろくじ）に 起（お）きます。電車（でんしゃ）で 会社（かいしゃ）へ 行（い）きます。会社（かいしゃ）は 8時（はちじ）から 5時（ごじ）までです。土曜日（どようび）と 日曜日（にちようび）は 休（やす）みです。',
    vi: 'Tôi là Nam. Tôi là người Việt Nam. Tôi là nhân viên công ty gas. Sáng nào tôi cũng dậy lúc 6 giờ. Tôi đi tàu điện đến công ty. Công ty làm từ 8 giờ đến 5 giờ. Thứ Bảy và Chủ Nhật là ngày nghỉ.',
    q: [
      ['ナムさんは 何（なに）で 会社（かいしゃ）へ 行（い）きますか。', ['電車（でんしゃ）で 行（い）きます。', 'バスで 行（い）きます。', '車（くるま）で 行（い）きます。', '歩（ある）いて 行（い）きます。'], '電車（でんしゃ）で 会社（かいしゃ）へ 行（い）きます。'],
      ['ナムさんの 会社（かいしゃ）は 何時（なんじ）までですか。', ['5時（ごじ）までです。', '8時（はちじ）までです。', '6時（ろくじ）までです。', '土曜日（どようび）までです。'], '会社（かいしゃ）は 8時（はちじ）から 5時（ごじ）までです。'],
      ['正（ただ）しい ものは どれですか。(Câu nào đúng với nội dung?)', ['土曜日（どようび）は 休（やす）みです。', '毎朝（まいあさ） 8時（はちじ）に 起（お）きます。', 'ナムさんは 日本人（にほんじん）です。', '日曜日（にちようび）も 働（はたら）きます。'], '土曜日（どようび）と 日曜日（にちようび）は 休（やす）みです。']
    ] },
  { id: 'r2', l: 10, t: 'Phòng của tôi', kind: 'Đoạn văn ngắn',
    text: '私（わたし）の 部屋（へや）は 2階（にかい）に あります。部屋（へや）に ベッドと 机（つくえ）が あります。机（つくえ）の 上（うえ）に パソコンと 家族（かぞく）の 写真（しゃしん）が あります。窓（まど）の 近（ちか）くに 大（おお）きい 木（き）が あります。木（き）の 下（した）に 猫（ねこ）が います。',
    vi: 'Phòng của tôi ở tầng 2. Trong phòng có giường và bàn. Trên bàn có máy tính và ảnh gia đình. Gần cửa sổ có một cái cây lớn. Dưới gốc cây có con mèo.',
    q: [
      ['机（つくえ）の 上（うえ）に 何（なに）が ありますか。', ['パソコンと 写真（しゃしん）', 'ベッドと 机（つくえ）', '猫（ねこ）', '大（おお）きい 木（き）'], '机（つくえ）の 上（うえ）に パソコンと 家族（かぞく）の 写真（しゃしん）が あります。'],
      ['猫（ねこ）は どこに いますか。', ['木（き）の 下（した）', '机（つくえ）の 上（うえ）', 'ベッドの 上（うえ）', '部屋（へや）の 中（なか）'], '木（き）の 下（した）に 猫（ねこ）が います。']
    ] },
  { id: 'r3', l: 13, t: 'Tin nhắn rủ đi xem phim', kind: 'Tin nhắn',
    text: '田中（たなか）さん\n今週（こんしゅう）の 土曜日（どようび）、いっしょに 映画（えいが）を 見（み）に 行（い）きませんか。映画（えいが）は 午後（ごご）2時（にじ）からです。1時半（いちじはん）に 駅（えき）の 前（まえ）で 会（あ）いましょう。それから、夜（よる）は ラーメンを 食（た）べに 行（い）きたいです。\nナム',
    vi: 'Anh Tanaka, thứ Bảy tuần này cùng đi xem phim không? Phim chiếu từ 2 giờ chiều. Mình gặp nhau trước ga lúc 1 rưỡi nhé. Sau đó, buổi tối tôi muốn đi ăn ramen. — Nam',
    q: [
      ['ナムさんと 田中（たなか）さんは 何時（なんじ）に 会（あ）いますか。', ['1時半（いちじはん）', '2時（にじ）', '2時半（にじはん）', '1時（いちじ）'], '1時半（いちじはん）に 駅（えき）の 前（まえ）で 会（あ）いましょう。 Phim bắt đầu lúc 2 giờ, nhưng hẹn gặp lúc 1 rưỡi.'],
      ['二人（ふたり）は どこで 会（あ）いますか。', ['駅（えき）の 前（まえ）', '映画館（えいがかん）', 'ラーメン屋（や）', 'ナムさんの 家（うち）'], '駅（えき）の 前（まえ）で 会（あ）いましょう。'],
      ['ナムさんは 夜（よる）、何（なに）を したいですか。', ['ラーメンを 食（た）べに 行（い）きたいです。', '映画（えいが）を 見（み）たいです。', '家（うち）へ 帰（かえ）りたいです。', '駅（えき）で 会（あ）いたいです。'], '夜（よる）は ラーメンを 食（た）べに 行（い）きたいです。']
    ] },
  { id: 'r4', l: 18, t: 'Bảng thông báo thư viện', kind: 'Tìm thông tin',
    text: 'さくら図書館（としょかん）\n・月曜日（げつようび）は 休（やす）みです。\n・火曜日（かようび）から 金曜日（きんようび）までは 午前（ごぜん）9時（くじ）から 午後（ごご）7時（しちじ）までです。\n・土曜日（どようび）と 日曜日（にちようび）は 午前（ごぜん）10時（じゅうじ）から 午後（ごご）5時（ごじ）までです。\n・本（ほん）は 2週間（にしゅうかん） 借（か）りる ことが できます。\n・図書館（としょかん）の 中（なか）で 食（た）べ物（もの）を 食（た）べないで ください。',
    vi: 'Thư viện Sakura. Thứ Hai nghỉ. Thứ Ba đến thứ Sáu mở từ 9 giờ sáng đến 7 giờ tối. Thứ Bảy, Chủ Nhật mở từ 10 giờ sáng đến 5 giờ chiều. Có thể mượn sách 2 tuần. Xin đừng ăn uống trong thư viện.',
    q: [
      ['日曜日（にちようび）は 何時（なんじ）までですか。', ['午後（ごご）5時（ごじ）まで', '午後（ごご）7時（しちじ）まで', '午前（ごぜん）10時（じゅうじ）まで', '休（やす）みです'], '土曜日（どようび）と 日曜日（にちようび）は 午後（ごご）5時（ごじ）までです。'],
      ['図書館（としょかん）が 休（やす）みの 日（ひ）は いつですか。', ['月曜日（げつようび）', '火曜日（かようび）', '土曜日（どようび）', '日曜日（にちようび）'], '月曜日（げつようび）は 休（やす）みです。'],
      ['本（ほん）は どのくらい 借（か）りる ことが できますか。', ['2週間（にしゅうかん）', '2日（ふつか）', '1週間（いっしゅうかん）', '1か月（いっかげつ）'], '本（ほん）は 2週間（にしゅうかん） 借（か）りる ことが できます。']
    ] },
  { id: 'r5', l: 19, t: 'Nhật ký leo núi Phú Sĩ', kind: 'Đoạn văn',
    text: '先週（せんしゅう）の 日曜日（にちようび）、友達（ともだち）と 富士山（ふじさん）に 登（のぼ）りました。朝（あさ） 5時（ごじ）に 起（お）きて、バスで 行（い）きました。山（やま）の 上（うえ）は とても 寒（さむ）かったですが、景色（けしき）が きれいでした。私（わたし）は それまで 富士山（ふじさん）に 登（のぼ）った ことが ありませんでしたから、とても うれしかったです。今度（こんど）は 冬（ふゆ）の 北海道（ほっかいどう）へ 行（い）きたいです。',
    vi: 'Chủ Nhật tuần trước, tôi đã leo núi Phú Sĩ cùng bạn. Tôi dậy lúc 5 giờ sáng và đi bằng xe buýt. Trên đỉnh núi rất lạnh nhưng phong cảnh đẹp. Trước đó tôi chưa từng leo núi Phú Sĩ nên rất vui. Lần tới tôi muốn đi Hokkaido vào mùa đông.',
    q: [
      ['山（やま）の 上（うえ）は どうでしたか。', ['寒（さむ）かったですが、景色（けしき）が きれいでした。', '暑（あつ）かったですが、景色（けしき）が きれいでした。', '寒（さむ）くて、景色（けしき）も よくなかったです。', '雨（あめ）でした。'], '山（やま）の 上（うえ）は とても 寒（さむ）かったですが、景色（けしき）が きれいでした。'],
      ['この 人（ひと）は 何（なに）で 富士山（ふじさん）へ 行（い）きましたか。', ['バス', '電車（でんしゃ）', '車（くるま）', '自転車（じてんしゃ）'], 'バスで 行（い）きました。'],
      ['この 人（ひと）は 前（まえ）に 富士山（ふじさん）に 登（のぼ）った ことが ありましたか。', ['いいえ、ありませんでした。', 'はい、1回（いっかい） ありました。', 'はい、何回（なんかい）も ありました。', '冬（ふゆ）に ありました。'], 'それまで 富士山（ふじさん）に 登（のぼ）った ことが ありませんでした = trước đó chưa từng leo.']
    ] },
  { id: 'r6', l: 25, t: 'Email của đồng nghiệp', kind: 'Email',
    text: 'ナムさん\n来週（らいしゅう）の 会議（かいぎ）は 水曜日（すいようび）の 午後（ごご）3時（さんじ）からです。会議（かいぎ）の まえに、資料（しりょう）を 10枚（じゅうまい） コピーして ください。もし 時間（じかん）が なかったら、私（わたし）が コピーしますから、火曜日（かようび）までに 連絡（れんらく）して ください。\n田中（たなか）',
    vi: 'Anh Nam, cuộc họp tuần sau bắt đầu lúc 3 giờ chiều thứ Tư. Trước cuộc họp, anh photo giúp 10 tờ tài liệu. Nếu anh không có thời gian thì tôi sẽ photo, nên hãy liên lạc với tôi chậm nhất là thứ Ba. — Tanaka',
    q: [
      ['会議（かいぎ）は いつですか。', ['水曜日（すいようび）の 午後（ごご）3時（さんじ）から', '火曜日（かようび）の 午後（ごご）3時（さんじ）から', '水曜日（すいようび）の 午前（ごぜん）10時（じゅうじ）から', '火曜日（かようび）の 午前（ごぜん）中（ちゅう）'], '会議（かいぎ）は 水曜日（すいようび）の 午後（ごご）3時（さんじ）からです。'],
      ['ナムさんは 会議（かいぎ）の まえに 何（なに）を しますか。', ['資料（しりょう）を コピーします。', '資料（しりょう）を 作（つく）ります。', '会議室（かいぎしつ）を 掃除（そうじ）します。', '田中（たなか）さんに 本（ほん）を 返（かえ）します。'], '会議（かいぎ）の まえに、資料（しりょう）を 10枚（じゅうまい） コピーして ください。'],
      ['時間（じかん）が なかったら、ナムさんは どう しますか。', ['火曜日（かようび）までに 田中（たなか）さんに 連絡（れんらく）します。', '水曜日（すいようび）に コピーします。', '会議（かいぎ）に 行（い）きません。', '何（なに）も しません。'], 'もし 時間（じかん）が なかったら、… 火曜日（かようび）までに 連絡（れんらく）して ください。']
    ] }
];
const STAR = [
  [2, '', ['この', '傘（かさ）は', 'だれの', 'ですか'], '。', 2, 'Cái ô này là của ai?'],
  [3, 'すみません、', ['靴（くつ）', '売（う）り場（ば）は', '何階（なんがい）', 'ですか'], '。', 1, 'Xin lỗi, quầy giày ở tầng mấy?'],
  [4, '銀行（ぎんこう）は', ['土曜日（どようび）', 'は', '何時（なんじ）', 'まで'], 'ですか。', 2, 'Ngân hàng thứ Bảy mở đến mấy giờ?'],
  [5, 'この 電車（でんしゃ）は', ['大阪（おおさか）', 'へ', '行（い）き', 'ません'], 'よ。', 2, 'Tàu này không đi Osaka đâu.'],
  [7, '「Cảm ơn」は', ['日本語（にほんご）', 'で', '何（なん）', 'です'], 'か。', 2, '"Cảm ơn" tiếng Nhật là gì?'],
  [8, 'ハノイは', ['とても', 'にぎやか', 'な', '町（まち）'], 'です。', 2, 'Hà Nội là thành phố rất náo nhiệt.'],
  [9, '私（わたし）は', ['日本（にほん）の', '歌（うた）', 'が', '好（す）き'], 'です。', 2, 'Tôi thích bài hát Nhật.'],
  [11, 'すみません、', ['80円（はちじゅうえん）の', '切手（きって）を', '3枚（さんまい）', 'ください'], '。', 1, 'Cho tôi 3 con tem loại 80 yên.'],
  [12, '日本料理（にほんりょうり）で', ['何（なに）', 'が', 'いちばん', 'おいしい'], 'ですか。', 3, 'Trong các món Nhật, món nào ngon nhất?'],
  [13, 'デパートへ', ['靴（くつ）', 'を', '買（か）い', 'に'], '行（い）きます。', 2, 'Tôi đến trung tâm thương mại để mua giày.'],
  [14, 'すみませんが、', ['この', '漢字（かんじ）の', '読（よ）み方（かた）を', '教（おし）えて'], 'ください。', 2, 'Xin lỗi, chỉ giúp tôi cách đọc chữ Hán này.'],
  [15, 'ここで', ['写真（しゃしん）', 'を', '撮（と）って', 'も'], 'いいですか。', 2, 'Tôi chụp ảnh ở đây được không?'],
  [16, '仕事（しごと）が', ['終（お）わって', 'から', '飲（の）み', 'に'], '行（い）きます。', 1, 'Xong việc rồi tôi đi uống.'],
  [17, '明日（あした）は', ['会社（かいしゃ）', 'へ', '来（こ）', 'なくても'], 'いいです。', 3, 'Mai không đến công ty cũng được.'],
  [18, '私（わたし）の', ['趣味（しゅみ）', 'は', '写真（しゃしん）を', '撮（と）る'], 'ことです。', 2, 'Sở thích của tôi là chụp ảnh.'],
  [19, '私（わたし）は', ['富士山（ふじさん）', 'に', '登（のぼ）った', 'ことが'], 'あります。', 2, 'Tôi đã từng leo núi Phú Sĩ.'],
  [21, '明日（あした）は', ['雨（あめ）', 'が', '降（ふ）る', 'と'], '思（おも）います。', 2, 'Tôi nghĩ mai trời sẽ mưa.'],
  [22, 'これは', ['母（はは）', 'が', '作（つく）った', '料理（りょうり）'], 'です。', 2, 'Đây là món mẹ tôi nấu.'],
  [23, 'この', ['ボタン', 'を', '押（お）す', 'と'], '、お釣（つ）りが 出（で）ます。', 2, 'Bấm nút này thì tiền thừa sẽ ra.'],
  [24, '私（わたし）は 田中（たなか）さんに', ['駅（えき）', 'まで', '送（おく）って', 'もらい'], 'ました。', 2, 'Tôi được anh Tanaka đưa ra ga.'],
  [25, 'もし', ['お金（かね）', 'が', 'あった', 'ら'], '、旅行（りょこう）します。', 2, 'Nếu có tiền thì tôi sẽ đi du lịch.']
];

/* Truyện hỏi–đáp (theo cách "Mini-story" của Effortless English) và truyện đổi góc nhìn, bài 1–25.
   Một mạch truyện xuyên suốt: Nam (người Việt, 30 tuổi, nhân viên kinh doanh công ty gas ở Tokyo),
   anh Tanaka (đồng nghiệp lớn tuổi hơn), chị Sato (đồng nghiệp nữ cùng tuổi), Kenta (bạn thân).
   Mỗi dòng: [câu, nghĩa, [[câu hỏi, câu trả lời mẫu, nghĩa câu hỏi]], người nói (bỏ trống = người kể)].
   Chỉ dùng ngữ pháp đã học tới bài đó; các cụm đời thường (へえ, えっ, あれ？, わあ, すごく…) học như một cụm.
   role: người học đóng vai Nam để trả lời (vì ～たい／～と 思います chỉ dùng khi nói về bản thân). */
const STORY = [
{ l: 1, t: 'Ngày đầu đi làm',
  lines: [
    ['ナムさんは ベトナム人（じん）です。ガス会社（がいしゃ）の 社員（しゃいん）です。', 'Anh Nam là người Việt Nam. Anh ấy là nhân viên công ty gas.', [
      ['ナムさんは 日本人（にほんじん）ですか。', 'いいえ、ベトナム人（じん）です。', 'Anh Nam là người Nhật à?'],
      ['ナムさんは 学生（がくせい）ですか。', 'いいえ、学生（がくせい）じゃ ありません。社員（しゃいん）です。', 'Anh Nam là sinh viên à?'],
      ['ナムさんは 銀行（ぎんこう）の 社員（しゃいん）ですか。', 'いいえ、ガス会社（がいしゃ）の 社員（しゃいん）です。', 'Anh Nam là nhân viên ngân hàng à?']]],
    ['あ、ナムさんですか。はじめまして。田中（たなか）です。', 'À, anh là Nam phải không? Rất hân hạnh. Tôi là Tanaka.', [], '田中'],
    ['はじめまして。ナムです。どうぞ よろしく お願（ねが）いします。', 'Rất hân hạnh. Tôi là Nam. Rất mong được giúp đỡ.', [], 'ナム'],
    ['こんにちは。佐藤（さとう）です。私（わたし）も 営業（えいぎょう）です。よろしく！', 'Xin chào. Tôi là Sato. Tôi cũng làm kinh doanh. Rất vui được làm quen!', [
      ['佐藤（さとう）さんも 営業（えいぎょう）ですか。', 'はい、佐藤（さとう）さんも 営業（えいぎょう）です。', 'Chị Sato cũng làm kinh doanh à?']], '佐藤'],
    ['佐藤（さとう）さんは 28歳（にじゅうはっさい）です。ナムさんは 30歳（さんじゅっさい）です。', 'Chị Sato 28 tuổi. Anh Nam 30 tuổi.', [
      ['佐藤（さとう）さんは 何歳（なんさい）ですか。', '28歳（にじゅうはっさい）です。', 'Chị Sato bao nhiêu tuổi?'],
      ['ナムさんも 28歳（にじゅうはっさい）ですか。', 'いいえ、30歳（さんじゅっさい）です。', 'Anh Nam cũng 28 tuổi à?']]]
  ],
  pov: { t: 'Nam tự kể (ngôi thứ nhất)', note: 'ナムさんは → 私（わたし）は. Khi nói về mình không gắn さん.', lines: [
    ['私（わたし）は ナムです。ベトナム人（じん）です。ガス会社（がいしゃ）の 社員（しゃいん）です。', 'Tôi là Nam, người Việt Nam, nhân viên công ty gas.'],
    ['田中（たなか）さんと 佐藤（さとう）さんも 社員（しゃいん）です。', 'Anh Tanaka và chị Sato cũng là nhân viên.'],
    ['佐藤（さとう）さんは 28歳（にじゅうはっさい）です。私（わたし）は 30歳（さんじゅっさい）です。', 'Chị Sato 28 tuổi. Tôi 30 tuổi.']] } },

{ l: 2, t: 'Quà từ Việt Nam',
  lines: [
    ['ナムさん、それは 何（なん）ですか。', 'Anh Nam, đó là gì vậy?', [], '佐藤'],
    ['これですか。ベトナムの コーヒーです。お土産（みやげ）です。どうぞ。', 'Cái này à? Cà phê Việt Nam. Quà đó. Mời chị.', [
      ['ナムさんの お土産（みやげ）は 何（なん）ですか。', 'ベトナムの コーヒーです。', 'Quà của anh Nam là gì?'],
      ['その コーヒーは お土産（みやげ）ですか。', 'はい、お土産（みやげ）です。', 'Cà phê đó là quà à?'],
      ['それは 日本（にほん）の コーヒーですか。', 'いいえ、ベトナムの コーヒーです。', 'Đó là cà phê Nhật à?']], 'ナム'],
    ['わあ、ありがとう ございます！', 'Ồ, cảm ơn anh nhiều!', [], '佐藤'],
    ['あれ？この かばんは だれのですか。', 'Ơ? Cái cặp này của ai vậy?', [], '田中'],
    ['あ、それ、私（わたし）のです。', 'À, cái đó của tôi.', [
      ['その かばんは だれのですか。', '佐藤（さとう）さんのです。', 'Cái cặp đó là của ai?'],
      ['その かばんは 田中（たなか）さんのですか。', 'いいえ、佐藤（さとう）さんのです。', 'Cái cặp đó của anh Tanaka à?']], '佐藤']
  ],
  pov: { t: 'Chị Sato kể (ngôi thứ nhất)', note: 'Người kể đổi thành chị Sato: 佐藤（さとう）さんの → 私（わたし）の.', lines: [
    ['ナムさんの お土産（みやげ）は ベトナムの コーヒーです。', 'Quà của anh Nam là cà phê Việt Nam.'],
    ['あの かばんは 私（わたし）のです。田中（たなか）さんのじゃ ありません。', 'Cái cặp kia là của tôi. Không phải của anh Tanaka.']] } },

{ l: 3, t: 'Đi ăn trưa ở nhà ăn công ty',
  lines: [
    ['すみません、食堂（しょくどう）は どこですか。', 'Xin lỗi, nhà ăn ở đâu ạ?', [], 'ナム'],
    ['地下（ちか）です。エレベーターは あちらです。', 'Ở tầng hầm. Thang máy ở phía kia.', [
      ['食堂（しょくどう）は どこですか。', '地下（ちか）です。', 'Nhà ăn ở đâu?'],
      ['食堂（しょくどう）は 3階（さんがい）ですか。', 'いいえ、地下（ちか）です。', 'Nhà ăn ở tầng 3 à?']], '佐藤'],
    ['食堂（しょくどう）の カレーは 500円（ごひゃくえん）です。コーヒーは 100円（ひゃくえん）です。', 'Cà ri ở nhà ăn giá 500 yên. Cà phê 100 yên.', [
      ['カレーは いくらですか。', '500円（ごひゃくえん）です。', 'Cà ri giá bao nhiêu?'],
      ['コーヒーは 200円（にひゃくえん）ですか。', 'いいえ、100円（ひゃくえん）です。', 'Cà phê giá 200 yên à?']]],
    ['じゃ、カレーを ください。', 'Vậy cho tôi cà ri.', [
      ['ナムさんは 何（なに）を 買（か）いますか。', 'カレーです。', 'Anh Nam mua gì?'],
      ['ナムさんは すしを 買（か）いますか。', 'いいえ、カレーです。', 'Anh Nam mua sushi à?']], 'ナム'],
    ['はい、500円（ごひゃくえん）です。ありがとう ございます。', 'Vâng, 500 yên ạ. Cảm ơn quý khách.', [], '店員']
  ],
  pov: { t: 'Nam tự kể (ngôi thứ nhất)', note: 'Kể lại bằng câu đơn giản: N は (nơi chốn) です, N は ～円（えん）です.', lines: [
    ['会社（かいしゃ）の 食堂（しょくどう）は 地下（ちか）です。', 'Nhà ăn của công ty ở tầng hầm.'],
    ['カレーは 500円（ごひゃくえん）です。コーヒーは 100円（ひゃくえん）です。', 'Cà ri 500 yên. Cà phê 100 yên.'],
    ['私（わたし）は カレーを 買（か）いました。', 'Tôi đã mua cà ri.']] } },

{ l: 4, t: 'Làm thêm giờ',
  lines: [
    ['ナムさんの 会社（かいしゃ）は 9時（くじ）から 6時（ろくじ）までです。', 'Công ty anh Nam làm từ 9 giờ đến 6 giờ.', [
      ['会社（かいしゃ）は 何時（なんじ）から 何時（なんじ）までですか。', '9時（くじ）から 6時（ろくじ）までです。', 'Công ty làm từ mấy giờ đến mấy giờ?']]],
    ['ナムさん、今日（きょう）は 何時（なんじ）まで 働（はたら）きますか。', 'Anh Nam, hôm nay anh làm đến mấy giờ?', [], '佐藤'],
    ['8時（はちじ）までです。', 'Đến 8 giờ.', [
      ['ナムさんは 今日（きょう） 何時（なんじ）まで 働（はたら）きますか。', '8時（はちじ）までです。', 'Hôm nay anh Nam làm đến mấy giờ?'],
      ['6時（ろくじ）まで 働（はたら）きますか。', 'いいえ、8時（はちじ）までです。', 'Anh ấy làm đến 6 giờ à?']], 'ナム'],
    ['えっ、8時（はちじ）まで？ 大変（たいへん）ですね。', 'Hả, đến 8 giờ á? Vất vả nhỉ.', [], '佐藤'],
    ['昨日（きのう）も 8時（はちじ）まで 働（はたら）きました。1時（いちじ）に 寝（ね）ました。', 'Hôm qua anh ấy cũng làm đến 8 giờ. 1 giờ mới ngủ.', [
      ['ナムさんは 昨日（きのう） 何時（なんじ）に 寝（ね）ましたか。', '1時（いちじ）に 寝（ね）ました。', 'Hôm qua anh Nam ngủ lúc mấy giờ?'],
      ['昨日（きのう）は 11時（じゅういちじ）に 寝（ね）ましたか。', 'いいえ、1時（いちじ）に 寝（ね）ました。', 'Hôm qua anh ấy ngủ lúc 11 giờ à?']]],
    ['明日（あした）は 休（やす）みです。', 'Ngày mai anh ấy được nghỉ.', [
      ['明日（あした）も 働（はたら）きますか。', 'いいえ、明日（あした）は 休（やす）みです。', 'Mai anh ấy cũng đi làm à?']]]
  ],
  pov: { t: 'Nam tự kể chuyện hôm qua', note: 'Hôm nay ～ます ↔ hôm qua ～ました.', lines: [
    ['昨日（きのう）、私（わたし）は 8時（はちじ）まで 働（はたら）きました。', 'Hôm qua tôi làm đến 8 giờ.'],
    ['1時（いちじ）に 寝（ね）ました。', 'Tôi ngủ lúc 1 giờ.'],
    ['今日（きょう）も 8時（はちじ）まで 働（はたら）きます。明日（あした）は 休（やす）みです。', 'Hôm nay tôi cũng làm đến 8 giờ. Mai tôi nghỉ.']] } },

{ l: 5, t: 'Cuối tuần đi Kyoto',
  lines: [
    ['ナムさん、週末（しゅうまつ）は どこへ 行（い）きますか。', 'Anh Nam, cuối tuần anh đi đâu?', [], '佐藤'],
    ['京都（きょうと）へ 行（い）きます。', 'Tôi đi Kyoto.', [
      ['ナムさんは 週末（しゅうまつ） どこへ 行（い）きますか。', '京都（きょうと）へ 行（い）きます。', 'Cuối tuần anh Nam đi đâu?'],
      ['大阪（おおさか）へ 行（い）きますか。', 'いいえ、京都（きょうと）へ 行（い）きます。', 'Anh ấy đi Osaka à?']], 'ナム'],
    ['へえ、いいですね！ 一人（ひとり）で？', 'Ồ, hay quá! Đi một mình à?', [], '佐藤'],
    ['いいえ、友達（ともだち）と 行（い）きます。新幹線（しんかんせん）で 行（い）きます。', 'Không, tôi đi với bạn. Đi bằng Shinkansen.', [
      ['ナムさんは だれと 行（い）きますか。', '友達（ともだち）と 行（い）きます。', 'Anh Nam đi với ai?'],
      ['一人（ひとり）で 行（い）きますか。', 'いいえ、友達（ともだち）と 行（い）きます。', 'Anh ấy đi một mình à?'],
      ['何（なに）で 行（い）きますか。', '新幹線（しんかんせん）で 行（い）きます。', 'Anh ấy đi bằng gì?']], 'ナム'],
    ['二人（ふたり）は 土曜日（どようび）の 朝（あさ） 行（い）きます。日曜日（にちようび）の 夜（よる） 東京（とうきょう）へ 帰（かえ）ります。', 'Hai người đi vào sáng thứ Bảy, tối Chủ Nhật về Tokyo.', [
      ['いつ 東京（とうきょう）へ 帰（かえ）りますか。', '日曜日（にちようび）の 夜（よる） 帰（かえ）ります。', 'Khi nào họ về Tokyo?']]],
    ['ナムさん、お土産（みやげ）、お願（ねが）いしますね！', 'Anh Nam, nhớ mua quà nhé!', [], '佐藤']
  ],
  pov: { t: 'Tuần sau kể lại (quá khứ)', note: 'Kế hoạch ～ます → chuyện đã xong ～ました.', lines: [
    ['先週（せんしゅう）、ナムさんは 友達（ともだち）と 京都（きょうと）へ 行（い）きました。', 'Tuần trước anh Nam đi Kyoto với bạn.'],
    ['新幹線（しんかんせん）で 行（い）きました。', 'Họ đi bằng Shinkansen.'],
    ['日曜日（にちようび）の 夜（よる） 東京（とうきょう）へ 帰（かえ）りました。', 'Tối Chủ Nhật họ về Tokyo.']] } },

{ l: 6, t: 'Rủ ăn trưa và đi karaoke',
  lines: [
    ['ナムさん、いっしょに 昼（ひる）ご飯（はん）を 食（た）べませんか。', 'Anh Nam, cùng ăn trưa không?', [], '佐藤'],
    ['いいですね。どこで 食（た）べますか。', 'Được đấy. Ăn ở đâu?', [], 'ナム'],
    ['駅（えき）の 前（まえ）の ラーメン屋（や）で 食（た）べましょう。', 'Ăn ở quán ramen trước ga đi.', [
      ['二人（ふたり）は どこで 昼（ひる）ご飯（はん）を 食（た）べますか。', '駅（えき）の 前（まえ）の ラーメン屋（や）で 食（た）べます。', 'Hai người ăn trưa ở đâu?'],
      ['何（なに）を 食（た）べますか。', 'ラーメンを 食（た）べます。', 'Họ ăn gì?']], '佐藤'],
    ['それから、今晩（こんばん） みんなで カラオケに 行（い）きませんか。', 'À còn nữa, tối nay mọi người cùng đi karaoke không?', [], '佐藤'],
    ['今晩（こんばん）ですか…。すみません、ちょっと…。', 'Tối nay à… Xin lỗi, tôi hơi…', [
      ['ナムさんは 今晩（こんばん） カラオケに 行（い）きますか。', 'いいえ、行（い）きません。', 'Tối nay anh Nam có đi karaoke không?']], 'ナム'],
    ['そうですか。じゃ、また 今度（こんど）。', 'Vậy à. Thế để lần sau nhé.', [], '佐藤'],
    ['ナムさんは 今晩（こんばん） うちで 日本語（にほんご）を 勉強（べんきょう）します。', 'Tối nay anh Nam học tiếng Nhật ở nhà.', [
      ['ナムさんは 今晩（こんばん） 何（なに）を しますか。', '日本語（にほんご）を 勉強（べんきょう）します。', 'Tối nay anh Nam làm gì?'],
      ['どこで 勉強（べんきょう）しますか。', 'うちで 勉強（べんきょう）します。', 'Anh ấy học ở đâu?']]]
  ],
  pov: { t: 'Hôm sau kể lại (quá khứ)', note: '～ます → ～ました; ～ませんか (lời rủ) → kể lại việc đã làm.', lines: [
    ['昨日（きのう）、ナムさんは 佐藤（さとう）さんと 駅（えき）の 前（まえ）で ラーメンを 食（た）べました。', 'Hôm qua anh Nam ăn ramen với chị Sato ở trước ga.'],
    ['夜（よる）、カラオケに 行（い）きませんでした。', 'Buổi tối anh ấy không đi karaoke.'],
    ['うちで 日本語（にほんご）を 勉強（べんきょう）しました。', 'Anh ấy học tiếng Nhật ở nhà.']] } },

{ l: 7, t: 'Sinh nhật chị Sato',
  lines: [
    ['今日（きょう）は 佐藤（さとう）さんの 誕生日（たんじょうび）です。', 'Hôm nay là sinh nhật chị Sato.', [
      ['今日（きょう）は だれの 誕生日（たんじょうび）ですか。', '佐藤（さとう）さんの 誕生日（たんじょうび）です。', 'Hôm nay là sinh nhật của ai?']]],
    ['佐藤（さとう）さん、お誕生日（たんじょうび） おめでとう ございます。これ、どうぞ。', 'Chị Sato, chúc mừng sinh nhật. Cái này, tặng chị.', [], 'ナム'],
    ['わあ、花（はな）！ ありがとう！', 'Ồ, hoa! Cảm ơn anh!', [
      ['ナムさんは 佐藤（さとう）さんに 何（なに）を あげましたか。', '花（はな）を あげました。', 'Anh Nam đã tặng chị Sato cái gì?']], '佐藤'],
    ['田中（たなか）さんは ケーキを あげました。', 'Anh Tanaka tặng bánh kem.', [
      ['田中（たなか）さんは 何（なに）を あげましたか。', 'ケーキを あげました。', 'Anh Tanaka đã tặng cái gì?']]],
    ['ナムさん、「花（はな）」は ベトナム語（ご）で 何（なん）ですか。', 'Anh Nam, "hana" tiếng Việt là gì?', [], '佐藤'],
    ['「hoa」です。', 'Là "hoa".', [
      ['佐藤（さとう）さんは だれに ベトナム語（ご）を 習（なら）いましたか。', 'ナムさんに 習（なら）いました。', 'Chị Sato đã học tiếng Việt với ai?']], 'ナム'],
    ['三人（さんにん）は もう ケーキを 食（た）べました。', 'Ba người đã ăn bánh rồi.', [
      ['三人（さんにん）は もう ケーキを 食（た）べましたか。', 'はい、もう 食（た）べました。', 'Ba người đã ăn bánh chưa?']]]
  ],
  pov: { t: 'Chị Sato kể (đổi chiều cho–nhận)', note: 'Người cho ～に あげました ↔ người nhận ～に もらいました; 教（おし）えます ↔ 習（なら）います.', lines: [
    ['私（わたし）は ナムさんに 花（はな）を もらいました。', 'Tôi được anh Nam tặng hoa.'],
    ['田中（たなか）さんに ケーキを もらいました。', 'Tôi được anh Tanaka tặng bánh kem.'],
    ['ナムさんは 私（わたし）に ベトナム語（ご）を 教（おし）えました。', 'Anh Nam đã dạy tôi tiếng Việt.']] } },

{ l: 8, t: 'Ký túc xá mới',
  lines: [
    ['ナムさん、新（あたら）しい 寮（りょう）は どうですか。', 'Anh Nam, ký túc xá mới thế nào?', [], '佐藤'],
    ['きれいですよ。でも、ちょっと 小（ちい）さいです。', 'Sạch đẹp lắm. Nhưng hơi nhỏ.', [
      ['寮（りょう）は きれいですか。', 'はい、きれいです。', 'Ký túc xá có sạch đẹp không?'],
      ['寮（りょう）は 大（おお）きいですか。', 'いいえ、ちょっと 小（ちい）さいです。', 'Ký túc xá có lớn không?']], 'ナム'],
    ['町（まち）は どうですか。', 'Khu phố thế nào?', [], '佐藤'],
    ['静（しず）かな 町（まち）です。食（た）べ物（もの）も おいしいですよ。', 'Khu phố yên tĩnh. Đồ ăn cũng ngon nữa.', [
      ['どんな 町（まち）ですか。', '静（しず）かな 町（まち）です。', 'Là khu phố như thế nào?'],
      ['にぎやかな 町（まち）ですか。', 'いいえ、静（しず）かな 町（まち）です。', 'Là khu phố náo nhiệt à?']], 'ナム'],
    ['いいですね。仕事（しごと）は どうですか。', 'Thích nhỉ. Công việc thì sao?', [], '佐藤'],
    ['忙（いそが）しいですが、おもしろいです。', 'Bận nhưng thú vị.', [
      ['ナムさんの 仕事（しごと）は 暇（ひま）ですか。', 'いいえ、忙（いそが）しいです。', 'Công việc của anh Nam rảnh à?'],
      ['仕事（しごと）は おもしろいですか。', 'はい、おもしろいです。', 'Công việc có thú vị không?']], 'ナム']
  ],
  pov: { t: 'Nam tự kể (ngôi thứ nhất)', note: 'Trả lời hỏi đáp → kể liền thành đoạn.', lines: [
    ['私（わたし）の 新（あたら）しい 寮（りょう）は きれいですが、ちょっと 小（ちい）さいです。', 'Ký túc xá mới của tôi sạch đẹp nhưng hơi nhỏ.'],
    ['静（しず）かな 町（まち）です。食（た）べ物（もの）も おいしいです。', 'Khu phố yên tĩnh. Đồ ăn cũng ngon.'],
    ['仕事（しごと）は 忙（いそが）しいですが、おもしろいです。', 'Công việc bận nhưng thú vị.']] } },

{ l: 9, t: 'Natto và lời từ chối',
  lines: [
    ['ナムさん、納豆（なっとう）が 好（す）きですか。', 'Anh Nam, anh có thích natto không?', [], '佐藤'],
    ['納豆（なっとう）ですか…。あまり 好（す）きじゃ ありません。', 'Natto à… Tôi không thích lắm.', [
      ['ナムさんは 納豆（なっとう）が 好（す）きですか。', 'いいえ、あまり 好（す）きじゃ ありません。', 'Anh Nam có thích natto không?']], 'ナム'],
    ['え、そうですか。私（わたし）は 大好（だいす）きです！', 'Ơ, vậy à. Tôi thì cực thích!', [
      ['佐藤（さとう）さんは 納豆（なっとう）が 好（す）きですか。', 'はい、大好（だいす）きです。', 'Chị Sato có thích natto không?']], '佐藤'],
    ['ナムさんは すしが 好（す）きです。日本（にほん）の 料理（りょうり）は だいたい 好（す）きです。', 'Anh Nam thích sushi. Món Nhật thì anh ấy thích hầu hết.', [
      ['ナムさんは 何（なに）が 好（す）きですか。', 'すしが 好（す）きです。', 'Anh Nam thích gì?']]],
    ['ナムさん、今晩（こんばん） カラオケに 行（い）きませんか。', 'Anh Nam, tối nay đi karaoke không?', [], '田中'],
    ['すみません、今晩（こんばん）は ちょっと…。明日（あした） 日本語（にほんご）の 試験（しけん）が ありますから。', 'Xin lỗi, tối nay tôi hơi… Vì mai tôi có bài thi tiếng Nhật.', [
      ['ナムさんは どうして カラオケに 行（い）きませんか。', '明日（あした） 日本語（にほんご）の 試験（しけん）が ありますから。', 'Tại sao anh Nam không đi karaoke?'],
      ['明日（あした） 何（なに）が ありますか。', '日本語（にほんご）の 試験（しけん）が あります。', 'Ngày mai có gì?']], 'ナム'],
    ['そうですか。残念（ざんねん）ですね。', 'Vậy à. Tiếc nhỉ.', [], '田中']
  ],
  pov: { t: 'Chị Sato tự kể', note: 'Nói về sở thích của mình và của người khác bằng ～が 好（す）きです.', lines: [
    ['私（わたし）は 納豆（なっとう）が 大好（だいす）きです。', 'Tôi cực thích natto.'],
    ['でも、ナムさんは 納豆（なっとう）が あまり 好（す）きじゃ ありません。すしが 好（す）きです。', 'Nhưng anh Nam không thích natto lắm. Anh ấy thích sushi.'],
    ['ナムさんは 明日（あした） 試験（しけん）が ありますから、今晩（こんばん） カラオケに 行（い）きません。', 'Anh Nam mai có bài thi nên tối nay không đi karaoke.']] } },

{ l: 10, t: 'Chìa khóa đâu rồi?',
  lines: [
    ['あれ？ かぎが ありません…。', 'Ơ? Không thấy chìa khóa đâu…', [
      ['ナムさんは 何（なに）が ありませんか。', 'かぎが ありません。', 'Anh Nam không thấy cái gì?']], 'ナム'],
    ['かばんの 中（なか）は？', 'Trong cặp thì sao?', [], '佐藤'],
    ['…ありません。', '…Không có.', [
      ['かぎは かばんの 中（なか）に ありましたか。', 'いいえ、ありませんでした。', 'Chìa khóa có ở trong cặp không?']], 'ナム'],
    ['机（つくえ）の 上（うえ）は？', 'Trên bàn thì sao?', [], '佐藤'],
    ['…ありません。', '…Cũng không.', [
      ['机（つくえ）の 上（うえ）に ありましたか。', 'いいえ、ありませんでした。', 'Có ở trên bàn không?']], 'ナム'],
    ['ナムさん、かぎは ドアの 前（まえ）に ありますよ。', 'Anh Nam, chìa khóa ở trước cửa kìa.', [
      ['かぎは どこに ありましたか。', 'ドアの 前（まえ）に ありました。', 'Chìa khóa ở đâu?'],
      ['だれが かぎを 見（み）ましたか。', '田中（たなか）さんです。', 'Ai đã thấy chìa khóa?']], '田中'],
    ['あ、本当（ほんとう）ですね！ ありがとう ございます。', 'A, đúng thật! Cảm ơn anh.', [], 'ナム']
  ],
  pov: { t: 'Kể lại (quá khứ)', note: 'あります → ありました, ありません → ありませんでした.', lines: [
    ['ナムさんの かぎは かばんの 中（なか）に ありませんでした。', 'Chìa khóa của anh Nam không có trong cặp.'],
    ['机（つくえ）の 上（うえ）にも ありませんでした。', 'Trên bàn cũng không có.'],
    ['ドアの 前（まえ）に ありました。', 'Nó ở trước cửa.']] } },

{ l: 11, t: 'Gửi quà sinh nhật cho mẹ',
  lines: [
    ['来週（らいしゅう）は ナムさんの お母（かあ）さんの 誕生日（たんじょうび）です。', 'Tuần sau là sinh nhật mẹ anh Nam.', [
      ['来週（らいしゅう）は だれの 誕生日（たんじょうび）ですか。', 'ナムさんの お母（かあ）さんの 誕生日（たんじょうび）です。', 'Tuần sau là sinh nhật của ai?']]],
    ['ナムさんは 郵便局（ゆうびんきょく）へ 行（い）きました。荷物（にもつ）を ベトナムへ 送（おく）ります。', 'Anh Nam đến bưu điện. Anh ấy gửi đồ về Việt Nam.', [
      ['ナムさんは どこへ 行（い）きましたか。', '郵便局（ゆうびんきょく）へ 行（い）きました。', 'Anh Nam đã đi đâu?']]],
    ['航空便（こうくうびん）ですか、船便（ふなびん）ですか。', 'Gửi đường hàng không hay đường biển ạ?', [], '局員'],
    ['航空便（こうくうびん）で お願（ねが）いします。何日（なんにち）ぐらい かかりますか。', 'Cho tôi gửi đường hàng không. Mất khoảng mấy ngày?', [], 'ナム'],
    ['1週間（いっしゅうかん）ぐらいです。', 'Khoảng 1 tuần ạ.', [
      ['航空便（こうくうびん）で どのくらい かかりますか。', '1週間（いっしゅうかん）ぐらい かかります。', 'Gửi đường hàng không mất bao lâu?']], '局員'],
    ['そうですか。じゃ、切手（きって）も 5枚（ごまい） ください。', 'Vậy à. Vậy cho tôi thêm 5 con tem.', [
      ['ナムさんは 切手（きって）を 何枚（なんまい） 買（か）いましたか。', '5枚（ごまい） 買（か）いました。', 'Anh Nam đã mua mấy con tem?']], 'ナム'],
    ['全部（ぜんぶ）で 3,500円（さんぜんごひゃくえん）です。', 'Tổng cộng 3.500 yên ạ.', [
      ['全部（ぜんぶ）で いくらですか。', '3,500円（さんぜんごひゃくえん）です。', 'Tổng cộng bao nhiêu tiền?']], '局員']
  ],
  pov: { t: 'Nam tự kể (ngôi thứ nhất)', note: 'Nói về mẹ người khác: お母（かあ）さん; nói về mẹ mình với người ngoài: 母（はは）.', lines: [
    ['来週（らいしゅう）は 母（はは）の 誕生日（たんじょうび）です。', 'Tuần sau là sinh nhật mẹ tôi.'],
    ['郵便局（ゆうびんきょく）で 荷物（にもつ）を 航空便（こうくうびん）で 送（おく）りました。', 'Tôi đã gửi đồ ở bưu điện bằng đường hàng không.'],
    ['1週間（いっしゅうかん）ぐらい かかります。全部（ぜんぶ）で 3,500円（さんぜんごひゃくえん）です。', 'Mất khoảng 1 tuần. Tổng cộng 3.500 yên.']] } },

{ l: 12, t: 'Về từ Hokkaido',
  lines: [
    ['ナムさん、北海道（ほっかいどう）は どうでしたか。', 'Anh Nam, Hokkaido thế nào?', [], '佐藤'],
    ['すごく 寒（さむ）かったです！ でも、楽（たの）しかったです。', 'Lạnh kinh khủng! Nhưng vui lắm.', [
      ['北海道（ほっかいどう）は どうでしたか。', 'すごく 寒（さむ）かったです。', 'Hokkaido thế nào?'],
      ['楽（たの）しかったですか。', 'はい、楽（たの）しかったです。', 'Có vui không?']], 'ナム'],
    ['東京（とうきょう）と どちらが 寒（さむ）かったですか。', 'So với Tokyo thì nơi nào lạnh hơn?', [], '佐藤'],
    ['北海道（ほっかいどう）の ほうが ずっと 寒（さむ）かったです。', 'Hokkaido lạnh hơn nhiều.', [
      ['北海道（ほっかいどう）と 東京（とうきょう）と どちらが 寒（さむ）かったですか。', '北海道（ほっかいどう）の ほうが 寒（さむ）かったです。', 'Hokkaido và Tokyo, nơi nào lạnh hơn?']], 'ナム'],
    ['何（なに）が いちばん おいしかったですか。', 'Món gì ngon nhất?', [], '佐藤'],
    ['カニです！ すしより おいしかったです。', 'Cua! Ngon hơn cả sushi.', [
      ['何（なに）が いちばん おいしかったですか。', 'カニが いちばん おいしかったです。', 'Món gì ngon nhất?'],
      ['すしと カニと どちらが おいしかったですか。', 'カニの ほうが おいしかったです。', 'Sushi và cua, món nào ngon hơn?']], 'ナム'],
    ['天気（てんき）は あまり よくなかったです。毎日（まいにち） 雪（ゆき）でした。', 'Thời tiết không đẹp lắm. Ngày nào cũng có tuyết.', [
      ['天気（てんき）は よかったですか。', 'いいえ、あまり よくなかったです。', 'Thời tiết có đẹp không?']]]
  ],
  pov: { t: 'Nói chung (hiện tại)', note: 'Chuyện đã qua ～かったです → sự thật chung ～いです.', lines: [
    ['北海道（ほっかいどう）は 東京（とうきょう）より ずっと 寒（さむ）いです。', 'Hokkaido lạnh hơn Tokyo nhiều.'],
    ['北海道（ほっかいどう）の カニは とても おいしいです。', 'Cua Hokkaido rất ngon.'],
    ['冬（ふゆ）は 雪（ゆき）が 多（おお）いです。', 'Mùa đông nhiều tuyết.']] } },

{ l: 13, t: 'Đói bụng rồi!', asker: '佐藤', role: 'Bạn đóng vai Nam để trả lời. Câu hỏi là chị Sato hỏi Nam.',
  lines: [
    ['あー、お腹（なか）が すきましたね。', 'A, đói bụng rồi nhỉ.', [], '佐藤'],
    ['ええ。何（なに）か 食（た）べに 行（い）きませんか。', 'Ừ. Đi ăn gì đó không?', [], 'ナム'],
    ['いいですね。ナムさん、何（なに）が 食（た）べたいですか。', 'Được đấy. Anh Nam muốn ăn gì?', [], '佐藤'],
    ['ラーメンが 食（た）べたいです。', 'Tôi muốn ăn ramen.', [
      ['ナムさん、何（なに）が 食（た）べたいですか。', 'ラーメンが 食（た）べたいです。', 'Anh Nam, anh muốn ăn gì?'],
      ['すしが 食（た）べたいですか。', 'いいえ、ラーメンが 食（た）べたいです。', 'Anh muốn ăn sushi à?']], 'ナム'],
    ['じゃ、駅（えき）の 前（まえ）の ラーメン屋（や）へ 行（い）きましょう。', 'Vậy đi quán ramen trước ga đi.', [
      ['どこへ 食（た）べに 行（い）きますか。', '駅（えき）の 前（まえ）の ラーメン屋（や）へ 行（い）きます。', 'Mình đi ăn ở đâu?']], '佐藤'],
    ['いらっしゃいませ。ご注文（ちゅうもん）は？', 'Xin chào quý khách. Quý khách gọi gì ạ?', [], '店員'],
    ['とんこつラーメンを ください。', 'Cho tôi ramen tonkotsu.', [
      ['ナムさん、何（なに）を 頼（たの）みますか。', 'とんこつラーメンを 頼（たの）みます。', 'Anh Nam, anh gọi món gì?']], 'ナム'],
    ['私（わたし）も それを お願（ねが）いします。', 'Tôi cũng lấy món đó.', [
      ['佐藤（さとう）さんも とんこつラーメンを 頼（たの）みましたか。', 'はい、佐藤（さとう）さんも 頼（たの）みました。', 'Chị Sato cũng gọi ramen tonkotsu à?']], '佐藤'],
    ['少々（しょうしょう） お待（ま）ち ください。', 'Xin quý khách chờ một chút.', [], '店員']
  ],
  pov: { t: 'Hôm sau chị Sato kể (quá khứ)', note: 'Kế hoạch ～に 行（い）きましょう → đã đi ～に 行（い）きました.', lines: [
    ['昨日（きのう）、ナムさんと 駅（えき）の 前（まえ）の ラーメン屋（や）へ 食（た）べに 行（い）きました。', 'Hôm qua tôi đi ăn ở quán ramen trước ga với anh Nam.'],
    ['ナムさんは とんこつラーメンを 食（た）べました。私（わたし）も 食（た）べました。', 'Anh Nam ăn ramen tonkotsu. Tôi cũng ăn món đó.']] } },

{ l: 14, t: 'Trời mưa, cho mượn ô',
  lines: [
    ['今（いま）、外（そと）は 雨（あめ）が 降（ふ）って います。', 'Bây giờ bên ngoài trời đang mưa.', [
      ['外（そと）は 雨（あめ）が 降（ふ）って いますか。', 'はい、降（ふ）って います。', 'Bên ngoài trời đang mưa à?']]],
    ['あ、雨（あめ）…。傘（かさ）が ありません…。', 'Á, mưa… Tôi không có ô…', [
      ['佐藤（さとう）さんは 傘（かさ）が ありますか。', 'いいえ、ありません。', 'Chị Sato có ô không?']], '佐藤'],
    ['傘（かさ）、貸（か）しましょうか。2本（にほん） ありますから。', 'Để tôi cho mượn ô nhé? Tôi có 2 cái.', [
      ['ナムさんは 佐藤（さとう）さんに 何（なに）を 貸（か）しますか。', '傘（かさ）を 貸（か）します。', 'Anh Nam cho chị Sato mượn gì?'],
      ['ナムさんは 傘（かさ）が 何本（なんぼん） ありますか。', '2本（にほん） あります。', 'Anh Nam có mấy cái ô?']], 'ナム'],
    ['え、いいですか。ありがとう！ 助（たす）かります。', 'Ơ, được không? Cảm ơn anh! Đỡ quá.', [], '佐藤'],
    ['田中（たなか）さんは 今（いま） 会議室（かいぎしつ）で 電話（でんわ）を かけて います。', 'Anh Tanaka bây giờ đang gọi điện ở phòng họp.', [
      ['田中（たなか）さんは 今（いま） 何（なに）を して いますか。', '電話（でんわ）を かけて います。', 'Anh Tanaka bây giờ đang làm gì?'],
      ['どこで 電話（でんわ）を かけて いますか。', '会議室（かいぎしつ）で かけて います。', 'Anh ấy đang gọi điện ở đâu?']]]
  ],
  pov: { t: 'Hôm sau chị Sato kể (quá khứ)', note: 'Đang xảy ra ～て います → việc đã xảy ra ～ました.', lines: [
    ['昨日（きのう）、雨（あめ）が 降（ふ）りました。', 'Hôm qua trời mưa.'],
    ['私（わたし）は 傘（かさ）が ありませんでした。', 'Tôi không có ô.'],
    ['ナムさんが 傘（かさ）を 貸（か）しました。本当（ほんとう）に 助（たす）かりました。', 'Anh Nam đã cho tôi mượn ô. Đỡ cho tôi thật.']] } },

{ l: 15, t: 'Xem ảnh gia đình',
  lines: [
    ['ナムさん、これ、ご家族（かぞく）の 写真（しゃしん）ですか。見（み）ても いいですか。', 'Anh Nam, đây là ảnh gia đình anh à? Tôi xem được không?', [
      ['佐藤（さとう）さんは 何（なに）を 見（み）ますか。', 'ナムさんの 家族（かぞく）の 写真（しゃしん）を 見（み）ます。', 'Chị Sato xem gì?']], '佐藤'],
    ['ええ、どうぞ。家族（かぞく）は ハノイに 住（す）んで います。', 'Vâng, chị xem đi. Gia đình tôi sống ở Hà Nội.', [
      ['ナムさんの 家族（かぞく）は どこに 住（す）んで いますか。', 'ハノイに 住（す）んで います。', 'Gia đình anh Nam sống ở đâu?']], 'ナム'],
    ['この 人（ひと）は お姉（ねえ）さんですか。何（なに）を して いますか。', 'Người này là chị gái anh à? Chị ấy làm nghề gì?', [], '佐藤'],
    ['ええ、姉（あね）です。銀行（ぎんこう）で 働（はたら）いて います。もう 結婚（けっこん）して います。', 'Vâng, chị tôi. Chị ấy làm ở ngân hàng. Chị ấy đã lập gia đình.', [
      ['お姉（ねえ）さんは どこで 働（はたら）いて いますか。', '銀行（ぎんこう）で 働（はたら）いて います。', 'Chị gái anh Nam làm ở đâu?'],
      ['お姉（ねえ）さんは 結婚（けっこん）して いますか。', 'はい、結婚（けっこん）して います。', 'Chị gái anh ấy đã kết hôn chưa?']], 'ナム'],
    ['ナムさんは？', 'Còn anh Nam?', [], '佐藤'],
    ['私（わたし）は まだ 独身（どくしん）です。いい 人（ひと）を 知（し）って いますか。', 'Tôi vẫn còn độc thân. Chị có biết ai được không?', [
      ['ナムさんは 結婚（けっこん）して いますか。', 'いいえ、まだ 独身（どくしん）です。', 'Anh Nam đã kết hôn chưa?']], 'ナム'],
    ['うーん…、知（し）りません！', 'Ừm… không biết!', [], '佐藤']
  ],
  pov: { t: 'Nam tự kể (ngôi thứ nhất)', note: 'Nói về gia đình mình: 家族（かぞく）, 姉（あね）; về gia đình người khác: ご家族（かぞく）, お姉（ねえ）さん.', lines: [
    ['私（わたし）の 家族（かぞく）は ハノイに 住（す）んで います。', 'Gia đình tôi sống ở Hà Nội.'],
    ['姉（あね）は 銀行（ぎんこう）で 働（はたら）いて います。もう 結婚（けっこん）して います。', 'Chị tôi làm ở ngân hàng, đã lập gia đình.'],
    ['私（わたし）は まだ 独身（どくしん）です。', 'Tôi vẫn còn độc thân.']] } },

{ l: 16, t: 'Đường đi làm vòng vèo',
  lines: [
    ['ナムさんは 毎朝（まいあさ） 6時（ろくじ）に 起（お）きて、ジョギングを して、シャワーを 浴（あ）びます。', 'Sáng nào anh Nam cũng dậy lúc 6 giờ, chạy bộ rồi tắm.', [
      ['ナムさんは 起（お）きて、何（なに）を しますか。', 'ジョギングを します。', 'Dậy xong anh Nam làm gì?'],
      ['ジョギングを して から、何（なに）を しますか。', 'シャワーを 浴（あ）びます。', 'Chạy bộ xong anh ấy làm gì?']]],
    ['ナムさん、会社（かいしゃ）まで どうやって 来（き）ますか。', 'Anh Nam, anh đến công ty bằng cách nào?', [], '佐藤'],
    ['新宿（しんじゅく）で 電車（でんしゃ）を 降（お）りて、バスに 乗（の）ります。', 'Tôi xuống tàu ở Shinjuku rồi lên xe buýt.', [
      ['ナムさんは どこで 電車（でんしゃ）を 降（お）りますか。', '新宿（しんじゅく）で 降（お）ります。', 'Anh Nam xuống tàu ở đâu?'],
      ['電車（でんしゃ）を 降（お）りて、何（なに）に 乗（の）りますか。', 'バスに 乗（の）ります。', 'Xuống tàu rồi anh ấy lên gì?']], 'ナム'],
    ['えっ、バス？ 新宿（しんじゅく）から 歩（ある）いて 10分（じゅっぷん）ですよ。', 'Hả, xe buýt á? Từ Shinjuku đi bộ có 10 phút thôi mà.', [
      ['新宿（しんじゅく）から 会社（かいしゃ）まで 歩（ある）いて 何分（なんぷん）ですか。', '10分（じゅっぷん）です。', 'Từ Shinjuku đến công ty đi bộ mất mấy phút?']], '佐藤'],
    ['本当（ほんとう）ですか！', 'Thật á!', [], 'ナム'],
    ['次（つぎ）の 日（ひ）から、ナムさんは 新宿（しんじゅく）から 歩（ある）いて 会社（かいしゃ）へ 行（い）きます。', 'Từ hôm sau, anh Nam đi bộ từ Shinjuku đến công ty.', [
      ['次（つぎ）の 日（ひ）から、ナムさんは バスに 乗（の）りますか。', 'いいえ、歩（ある）いて 行（い）きます。', 'Từ hôm sau anh Nam có đi xe buýt không?']]]
  ],
  pov: { t: 'Sáng hôm qua (quá khứ)', note: 'Chuỗi ～て、～て: chỉ động từ cuối đổi thì: 浴（あ）びます → 浴（あ）びました.', lines: [
    ['昨日（きのう）、ナムさんは 6時（ろくじ）に 起（お）きて、ジョギングを して、シャワーを 浴（あ）びました。', 'Hôm qua anh Nam dậy lúc 6 giờ, chạy bộ rồi tắm.'],
    ['新宿（しんじゅく）で 電車（でんしゃ）を 降（お）りて、会社（かいしゃ）まで 歩（ある）きました。', 'Anh ấy xuống tàu ở Shinjuku rồi đi bộ đến công ty.']] } },

{ l: 17, t: 'Bị cảm',
  lines: [
    ['今朝（けさ）、ナムさんは 熱（ねつ）が ありましたから、病院（びょういん）へ 行（い）きました。', 'Sáng nay anh Nam bị sốt nên đã đi bệnh viện.', [
      ['ナムさんは どこへ 行（い）きましたか。', '病院（びょういん）へ 行（い）きました。', 'Anh Nam đã đi đâu?'],
      ['どうして 病院（びょういん）へ 行（い）きましたか。', '熱（ねつ）が ありましたから。', 'Tại sao anh ấy đi bệnh viện?']]],
    ['風邪（かぜ）ですね。この 薬（くすり）を 飲（の）んで ください。今晩（こんばん）は お風呂（ふろ）に 入（はい）らないで ください。', 'Bị cảm rồi. Uống thuốc này nhé. Tối nay đừng tắm bồn.', [
      ['ナムさんは 今晩（こんばん） お風呂（ふろ）に 入（はい）っても いいですか。', 'いいえ、入（はい）っては いけません。', 'Tối nay anh Nam có được tắm bồn không?']], '医者'],
    ['あのう、明日（あした） 会社（かいしゃ）へ 行（い）かなければ なりませんか。', 'À… ngày mai tôi có phải đi làm không ạ?', [], 'ナム'],
    ['いいえ、行（い）かなくても いいですよ。', 'Không, không cần đi đâu.', [
      ['ナムさんは 明日（あした） 会社（かいしゃ）へ 行（い）かなければ なりませんか。', 'いいえ、行（い）かなくても いいです。', 'Mai anh Nam có phải đi làm không?']], '医者'],
    ['でも、ナムさんは 金曜日（きんようび）までに レポートを 出（だ）さなければ なりません。', 'Nhưng chậm nhất thứ Sáu anh Nam phải nộp báo cáo.', [
      ['いつまでに レポートを 出（だ）さなければ なりませんか。', '金曜日（きんようび）までです。', 'Chậm nhất khi nào phải nộp báo cáo?']]],
    ['ナムさん、大丈夫（だいじょうぶ）ですか。レポートは 心配（しんぱい）しないで ください。私（わたし）が 手伝（てつだ）います。', 'Anh Nam, anh ổn không? Đừng lo báo cáo. Tôi sẽ giúp.', [
      ['だれが レポートを 手伝（てつだ）いますか。', '佐藤（さとう）さんが 手伝（てつだ）います。', 'Ai sẽ giúp làm báo cáo?']], '佐藤']
  ],
  pov: { t: 'Tuần sau kể lại (quá khứ)', note: '～なければ なりません → ～なければ なりませんでした; ～なくても いいです → ～なくても よかったです.', lines: [
    ['先週（せんしゅう）、ナムさんは 風邪（かぜ）を ひきました。毎日（まいにち） 薬（くすり）を 飲（の）まなければ なりませんでした。', 'Tuần trước anh Nam bị cảm. Ngày nào anh ấy cũng phải uống thuốc.'],
    ['会社（かいしゃ）へ 行（い）かなくても よかったです。', 'Anh ấy không phải đi làm.'],
    ['佐藤（さとう）さんが レポートを 手伝（てつだ）いました。', 'Chị Sato đã giúp làm báo cáo.']] } },

{ l: 18, t: 'Đi karaoke',
  lines: [
    ['ナムさんの 趣味（しゅみ）は 何（なん）ですか。', 'Sở thích của anh Nam là gì?', [], '田中'],
    ['歌（うた）を 歌（うた）う ことです。', 'Là hát.', [
      ['ナムさんの 趣味（しゅみ）は 何（なん）ですか。', '歌（うた）を 歌（うた）う ことです。', 'Sở thích của anh Nam là gì?']], 'ナム'],
    ['えっ、日本（にほん）の 歌（うた）を 歌（うた）う ことが できますか。', 'Hả, anh hát được bài hát Nhật à?', [], '佐藤'],
    ['ええ、少（すこ）し。', 'Ừ, một chút.', [
      ['ナムさんは 日本（にほん）の 歌（うた）を 歌（うた）う ことが できますか。', 'はい、少（すこ）し できます。', 'Anh Nam có hát được bài hát Nhật không?']], 'ナム'],
    ['私（わたし）は 歌（うた）は ちょっと…。でも、ピアノを 弾（ひ）く ことが できますよ。', 'Tôi thì hát hơi… Nhưng tôi chơi được piano đấy.', [
      ['田中（たなか）さんは 何（なに）が できますか。', 'ピアノを 弾（ひ）く ことが できます。', 'Anh Tanaka biết làm gì?']], '田中'],
    ['金曜日（きんようび）の 夜（よる）、三人（さんにん）は カラオケに 行（い）きました。ナムさんは 日本（にほん）の 歌（うた）を たくさん 歌（うた）いました。', 'Tối thứ Sáu, ba người đi karaoke. Anh Nam hát rất nhiều bài Nhật.', [
      ['三人（さんにん）は いつ カラオケに 行（い）きましたか。', '金曜日（きんようび）の 夜（よる） 行（い）きました。', 'Ba người đi karaoke khi nào?']]],
    ['ナムさんは 寝（ね）る まえに、いつも 日本（にほん）の 歌（うた）を 聞（き）きます。', 'Trước khi ngủ, anh Nam luôn nghe nhạc Nhật.', [
      ['ナムさんは 寝（ね）る まえに、何（なに）を しますか。', '日本（にほん）の 歌（うた）を 聞（き）きます。', 'Trước khi ngủ anh Nam làm gì?']]]
  ],
  pov: { t: 'Nam tự kể (ngôi thứ nhất)', note: 'Tự nói về khả năng của mình: ～ことが できます.', lines: [
    ['私（わたし）の 趣味（しゅみ）は 歌（うた）を 歌（うた）う ことです。', 'Sở thích của tôi là hát.'],
    ['日本（にほん）の 歌（うた）も 少（すこ）し 歌（うた）う ことが できます。', 'Tôi cũng hát được một chút bài hát Nhật.'],
    ['寝（ね）る まえに、いつも 日本（にほん）の 歌（うた）を 聞（き）きます。', 'Trước khi ngủ tôi luôn nghe nhạc Nhật.']] } },

{ l: 19, t: 'Lần đầu xem sumo',
  lines: [
    ['ナムさん、相撲（すもう）を 見（み）た ことが ありますか。', 'Anh Nam đã từng xem sumo chưa?', [], '田中'],
    ['テレビで 見（み）た ことは ありますが、本物（ほんもの）は 一度（いちど）も ありません。', 'Xem trên tivi thì có, nhưng ngoài đời thì chưa lần nào.', [
      ['ナムさんは テレビで 相撲（すもう）を 見（み）た ことが ありますか。', 'はい、あります。', 'Anh Nam đã từng xem sumo trên tivi chưa?'],
      ['本物（ほんもの）の 相撲（すもう）を 見（み）た ことが ありますか。', 'いいえ、一度（いちど）も ありません。', 'Anh ấy đã từng xem sumo ngoài đời chưa?']], 'ナム'],
    ['じゃ、来週（らいしゅう） いっしょに 見（み）に 行（い）きましょう。', 'Vậy tuần sau đi xem cùng nhé.', [], '田中'],
    ['次（つぎ）の 週（しゅう）、二人（ふたり）は 両国（りょうごく）へ 相撲（すもう）を 見（み）に 行（い）きました。', 'Tuần sau đó, hai người đến Ryogoku xem sumo.', [
      ['二人（ふたり）は どこへ 相撲（すもう）を 見（み）に 行（い）きましたか。', '両国（りょうごく）へ 行（い）きました。', 'Hai người đi xem sumo ở đâu?']]],
    ['二人（ふたり）は 相撲（すもう）を 見（み）たり、お弁当（べんとう）を 食（た）べたり しました。', 'Hai người vừa xem sumo, vừa ăn cơm hộp…', [
      ['二人（ふたり）は 何（なに）を しましたか。', '相撲（すもう）を 見（み）たり、お弁当（べんとう）を 食（た）べたり しました。', 'Hai người đã làm gì?']]],
    ['すごい！ 相撲（すもう）が 好（す）きに なりました！', 'Đỉnh quá! Tôi thích sumo luôn rồi!', [
      ['ナムさんは 相撲（すもう）が 好（す）きに なりましたか。', 'はい、好（す）きに なりました。', 'Anh Nam đã thích sumo chưa?']], 'ナム']
  ],
  pov: { t: 'Nam tự kể (ngôi thứ nhất)', note: 'Kinh nghiệm: ～た ことが あります; thay đổi: ～に なりました.', lines: [
    ['私（わたし）は 両国（りょうごく）で 相撲（すもう）を 見（み）た ことが あります。', 'Tôi đã từng xem sumo ở Ryogoku.'],
    ['田中（たなか）さんと 相撲（すもう）を 見（み）たり、お弁当（べんとう）を 食（た）べたり しました。', 'Tôi cùng anh Tanaka xem sumo, ăn cơm hộp…'],
    ['相撲（すもう）が 好（す）きに なりました。', 'Tôi đã thích sumo.']] } },

{ l: 20, t: 'Chủ Nhật với Kenta (nói chuyện thân mật)',
  lines: [
    ['ナム、日曜日（にちようび） 暇（ひま）？', 'Nam, Chủ Nhật rảnh không?', [], '健太'],
    ['うん、暇（ひま）だけど。何（なに）？', 'Ừ, rảnh. Gì thế?', [], 'ナム'],
    ['新宿（しんじゅく）に おいしい ラーメン屋（や）が あるよ。行（い）かない？', 'Ở Shinjuku có quán ramen ngon lắm. Đi không?', [], '健太'],
    ['いいね！ 行（い）く行（い）く！', 'Hay đấy! Đi chứ, đi chứ!', [], 'ナム'],
    ['日曜日（にちようび）、二人（ふたり）は 新宿（しんじゅく）で ラーメンを 食（た）べました。', 'Chủ Nhật hai người ăn ramen ở Shinjuku.', [
      ['二人（ふたり）は 何曜日（なんようび）に 会（あ）いましたか。', '日曜日（にちようび）に 会（あ）いました。', 'Hai người gặp nhau vào thứ mấy?'],
      ['二人（ふたり）は どこで ラーメンを 食（た）べましたか。', '新宿（しんじゅく）で 食（た）べました。', 'Hai người ăn ramen ở đâu?']]],
    ['どう？', 'Thế nào?', [], '健太'],
    ['すごく おいしい！ 最高（さいこう）！', 'Ngon cực! Tuyệt vời!', [
      ['ラーメンは どうでしたか。', 'すごく おいしかったです。', 'Ramen thế nào?'],
      ['ラーメンは まずかったですか。', 'いいえ、すごく おいしかったです。', 'Ramen dở à?']], 'ナム'],
    ['それから、二人（ふたり）は 映画（えいが）を 見（み）ました。でも、映画（えいが）は あまり おもしろくなかったです。', 'Sau đó hai người xem phim. Nhưng phim không hay lắm.', [
      ['映画（えいが）は おもしろかったですか。', 'いいえ、あまり おもしろくなかったです。', 'Phim có hay không?']]],
    ['映画（えいが）、つまらなかったね。', 'Phim chán nhỉ.', [], '健太'],
    ['うん…。でも、ラーメンは 最高（さいこう）だった！', 'Ừ… Nhưng ramen thì tuyệt!', [], 'ナム']
  ],
  pov: { t: 'Nhật ký của Nam (thể thông thường)', note: 'Nhật ký viết bằng thể thông thường: 食（た）べました → 食（た）べた, おもしろくなかったです → おもしろくなかった. Gọi bạn thân không có さん.', lines: [
    ['日曜日（にちようび）、健太（けんた）と 新宿（しんじゅく）で ラーメンを 食（た）べた。すごく おいしかった。', 'Chủ Nhật, ăn ramen với Kenta ở Shinjuku. Ngon cực.'],
    ['それから、映画（えいが）を 見（み）た。', 'Sau đó xem phim.'],
    ['映画（えいが）は あまり おもしろくなかった。でも、楽（たの）しい 一日（いちにち）だった。', 'Phim không hay lắm. Nhưng là một ngày vui.']] } },

{ l: 21, t: 'Cuộc sống ở Tokyo thế nào?', asker: '田中', role: 'Bạn đóng vai Nam để trả lời. Câu hỏi là anh Tanaka hỏi Nam.',
  lines: [
    ['ナムさん、東京（とうきょう）の 生活（せいかつ）に ついて どう 思（おも）いますか。', 'Anh Nam, anh nghĩ thế nào về cuộc sống ở Tokyo?', [], '田中'],
    ['電車（でんしゃ）が 便利（べんり）だと 思（おも）います。でも、朝（あさ）の ラッシュは 本当（ほんとう）に 大変（たいへん）です。', 'Tôi thấy tàu điện tiện lợi. Nhưng giờ cao điểm buổi sáng thì vất vả thật.', [
      ['ナムさん、東京（とうきょう）の 電車（でんしゃ）に ついて どう 思（おも）いますか。', '便利（べんり）だと 思（おも）います。', 'Anh Nam, anh nghĩ thế nào về tàu điện ở Tokyo?'],
      ['朝（あさ）の ラッシュは どうですか。', '本当（ほんとう）に 大変（たいへん）です。', 'Giờ cao điểm buổi sáng thế nào?']], 'ナム'],
    ['そうでしょう？ 私（わたし）も そう 思（おも）います。', 'Đúng không? Tôi cũng nghĩ vậy.', [], '田中'],
    ['あ、天気予報（てんきよほう）は 明日（あした） 雨（あめ）が 降（ふ）ると 言（い）いましたよ。', 'À, dự báo thời tiết nói mai trời mưa đấy.', [
      ['天気予報（てんきよほう）は 何（なん）と 言（い）いましたか。', '明日（あした） 雨（あめ）が 降（ふ）ると 言（い）いました。', 'Dự báo thời tiết đã nói gì?'],
      ['明日（あした）は 晴（は）れると 言（い）いましたか。', 'いいえ、雨（あめ）が 降（ふ）ると 言（い）いました。', 'Dự báo nói mai trời nắng à?']], '佐藤'],
    ['じゃ、明日（あした）は 傘（かさ）が 要（い）りますね。', 'Vậy mai cần ô nhỉ.', [
      ['明日（あした）は 何（なに）が 要（い）りますか。', '傘（かさ）が 要（い）ります。', 'Mai cần gì?']], 'ナム']
  ],
  pov: { t: 'Anh Tanaka thuật lại lời Nam', note: 'Ý kiến của mình ～と 思（おも）います → thuật lại lời người khác ～と 言（い）いました.', lines: [
    ['ナムさんは 東京（とうきょう）の 電車（でんしゃ）は 便利（べんり）だと 言（い）いました。', 'Anh Nam nói tàu điện ở Tokyo tiện lợi.'],
    ['でも、朝（あさ）の ラッシュは 大変（たいへん）だと 言（い）いました。', 'Nhưng anh ấy nói giờ cao điểm buổi sáng vất vả.']] } },

{ l: 22, t: 'Tìm căn hộ mới',
  lines: [
    ['ナムさんは 新（あたら）しい アパートを 探（さが）して います。', 'Anh Nam đang tìm căn hộ mới.', [
      ['ナムさんは 何（なに）を 探（さが）して いますか。', '新（あたら）しい アパートを 探（さが）して います。', 'Anh Nam đang tìm gì?']]],
    ['どんな 部屋（へや）が いいですか。', 'Anh muốn phòng như thế nào ạ?', [], '店員'],
    ['駅（えき）から 近（ちか）くて、安（やす）い 部屋（へや）が いいです。', 'Tôi muốn phòng gần ga và rẻ.', [
      ['ナムさんは どんな 部屋（へや）が いいですか。', '駅（えき）から 近（ちか）くて、安（やす）い 部屋（へや）が いいです。', 'Anh Nam muốn phòng như thế nào?']], 'ナム'],
    ['この 部屋（へや）は どうですか。駅（えき）から 歩（ある）いて 5分（ごふん）です。家賃（やちん）は 7万円（ななまんえん）です。', 'Phòng này thì sao ạ? Đi bộ từ ga 5 phút. Tiền thuê 70.000 yên.', [
      ['駅（えき）から 5分（ごふん）の 部屋（へや）は いくらですか。', '7万円（ななまんえん）です。', 'Phòng cách ga 5 phút giá bao nhiêu?']], '店員'],
    ['うーん、ちょっと 高（たか）いですね…。', 'Ừm, hơi đắt nhỉ…', [], 'ナム'],
    ['じゃ、こちらは？ 和室（わしつ）が ある 部屋（へや）で、6万円（ろくまんえん）です。', 'Vậy phòng này thì sao? Phòng có phòng kiểu Nhật, 60.000 yên.', [], '店員'],
    ['ナムさんが 借（か）りた 部屋（へや）は 和室（わしつ）が ある 6万円（ろくまんえん）の 部屋（へや）です。', 'Căn phòng anh Nam thuê là phòng có phòng kiểu Nhật, giá 60.000 yên.', [
      ['ナムさんが 借（か）りた 部屋（へや）は どんな 部屋（へや）ですか。', '和室（わしつ）が ある 部屋（へや）です。', 'Căn phòng anh Nam thuê là phòng như thế nào?'],
      ['その 部屋（へや）は いくらですか。', '6万円（ろくまんえん）です。', 'Phòng đó giá bao nhiêu?']]]
  ],
  pov: { t: 'Tách thành câu ngắn', note: 'Một câu có mệnh đề bổ nghĩa ↔ hai câu ngắn.', lines: [
    ['ナムさんは 部屋（へや）を 借（か）りました。その 部屋（へや）は 6万円（ろくまんえん）です。', 'Anh Nam đã thuê một phòng. Phòng đó giá 60.000 yên.'],
    ['その 部屋（へや）に 和室（わしつ）が あります。', 'Phòng đó có phòng kiểu Nhật.']] } },

{ l: 23, t: 'Chỉ đường cho người khác',
  lines: [
    ['すみません、市役所（しやくしょ）は どこですか。', 'Xin lỗi, tòa thị chính ở đâu ạ?', [
      ['女（おんな）の 人（ひと）は どこへ 行（い）きますか。', '市役所（しやくしょ）へ 行（い）きます。', 'Người phụ nữ đi đâu?']], '女の人'],
    ['市役所（しやくしょ）ですか。この 道（みち）を まっすぐ 行（い）くと、大（おお）きい 交差点（こうさてん）が あります。', 'Tòa thị chính à? Đi thẳng đường này sẽ có một ngã tư lớn.', [
      ['まっすぐ 行（い）くと、何（なに）が ありますか。', '大（おお）きい 交差点（こうさてん）が あります。', 'Đi thẳng thì có gì?']], 'ナム'],
    ['その 交差点（こうさてん）を 右（みぎ）へ 曲（ま）がると、左（ひだり）に 市役所（しやくしょ）が あります。', 'Rẽ phải ở ngã tư đó thì tòa thị chính ở bên trái.', [
      ['交差点（こうさてん）を どちらへ 曲（ま）がりますか。', '右（みぎ）へ 曲（ま）がります。', 'Đến ngã tư rẽ hướng nào?'],
      ['市役所（しやくしょ）は 右（みぎ）に ありますか。', 'いいえ、左（ひだり）に あります。', 'Tòa thị chính ở bên phải à?']], 'ナム'],
    ['ありがとう ございます。助（たす）かりました。', 'Cảm ơn anh. Đỡ cho tôi quá.', [], '女の人'],
    ['ナムさんは 日本（にほん）へ 来（き）た とき、道（みち）が 全然（ぜんぜん） わかりませんでした。でも、今（いま）は 道（みち）を 教（おし）える ことが できます。', 'Khi mới đến Nhật, anh Nam hoàn toàn không biết đường. Nhưng giờ anh ấy có thể chỉ đường cho người khác.', [
      ['ナムさんは 日本（にほん）へ 来（き）た とき、道（みち）が わかりましたか。', 'いいえ、全然（ぜんぜん） わかりませんでした。', 'Khi mới đến Nhật, anh Nam có biết đường không?'],
      ['今（いま）は 道（みち）を 教（おし）える ことが できますか。', 'はい、できます。', 'Bây giờ anh ấy có chỉ đường được không?']]]
  ],
  pov: { t: 'Chỉ đường bằng ～て ください', note: 'Mô tả "hễ ～ thì có ～" (～と) → hướng dẫn trực tiếp (～て ください).', lines: [
    ['この 道（みち）を まっすぐ 行（い）って ください。', 'Anh/chị đi thẳng đường này.'],
    ['大（おお）きい 交差点（こうさてん）を 右（みぎ）へ 曲（ま）がって ください。', 'Đến ngã tư lớn thì rẽ phải.'],
    ['市役所（しやくしょ）は 左（ひだり）に あります。', 'Tòa thị chính ở bên trái.']] } },

{ l: 24, t: 'Chuyển nhà',
  lines: [
    ['先週（せんしゅう）の 土曜日（どようび）、ナムさんは 新（あたら）しい アパートへ 引（ひ）っ越（こ）しました。', 'Thứ Bảy tuần trước, anh Nam chuyển đến căn hộ mới.', [
      ['ナムさんは いつ 引（ひ）っ越（こ）しましたか。', '先週（せんしゅう）の 土曜日（どようび）です。', 'Anh Nam chuyển nhà khi nào?']]],
    ['田中（たなか）さんが 荷物（にもつ）を 運（はこ）んで くれました。佐藤（さとう）さんは 車（くるま）を 貸（か）して くれました。', 'Anh Tanaka khiêng đồ giúp. Chị Sato cho mượn xe.', [
      ['だれが 荷物（にもつ）を 運（はこ）んで くれましたか。', '田中（たなか）さんが 運（はこ）んで くれました。', 'Ai đã khiêng đồ giúp?'],
      ['佐藤（さとう）さんは 何（なに）を して くれましたか。', '車（くるま）を 貸（か）して くれました。', 'Chị Sato đã làm gì giúp?']]],
    ['本当（ほんとう）に 助（たす）かりました。お礼（れい）に ベトナム料理（りょうり）を 作（つく）りますね。', 'Thật sự đỡ cho tôi quá. Để cảm ơn, tôi sẽ nấu món Việt nhé.', [
      ['ナムさんは お礼（れい）に 何（なに）を 作（つく）りますか。', 'ベトナム料理（りょうり）を 作（つく）ります。', 'Để cảm ơn, anh Nam nấu gì?']], 'ナム'],
    ['その 夜（よる）、ナムさんは 二人（ふたり）に フォーを 作（つく）って あげました。', 'Tối hôm đó, anh Nam nấu phở cho hai người.', [
      ['ナムさんは 二人（ふたり）に 何（なに）を 作（つく）って あげましたか。', 'フォーを 作（つく）って あげました。', 'Anh Nam đã nấu gì cho hai người?']]],
    ['おいしい！ ナムさん、今度（こんど） 作（つく）り方（かた）を 教（おし）えて ください！', 'Ngon quá! Anh Nam, lần sau dạy tôi cách nấu nhé!', [], '佐藤']
  ],
  pov: { t: 'Anh Tanaka kể', note: 'Đổi người kể: ～て くれました (người khác làm cho mình) ↔ ～て あげました／～ました (mình làm cho người khác).', lines: [
    ['先週（せんしゅう）、ナムさんが 引（ひ）っ越（こ）しを しました。私（わたし）は 荷物（にもつ）を 運（はこ）びました。', 'Tuần trước anh Nam chuyển nhà. Tôi đã khiêng đồ.'],
    ['佐藤（さとう）さんは ナムさんに 車（くるま）を 貸（か）して あげました。', 'Chị Sato đã cho anh Nam mượn xe.'],
    ['ナムさんは 私（わたし）たちに フォーを 作（つく）って くれました。', 'Anh Nam đã nấu phở cho chúng tôi.']] } },

{ l: 25, t: 'Chia tay, chuyển đến Osaka',
  lines: [
    ['来月（らいげつ）、ナムさんは 大阪（おおさか）の 支社（ししゃ）へ 転勤（てんきん）します。', 'Tháng sau anh Nam chuyển công tác đến chi nhánh Osaka.', [
      ['ナムさんは 来月（らいげつ） どこへ 転勤（てんきん）しますか。', '大阪（おおさか）の 支社（ししゃ）へ 転勤（てんきん）します。', 'Tháng sau anh Nam chuyển công tác đi đâu?'],
      ['ナムさんは いつ 大阪（おおさか）へ 転勤（てんきん）しますか。', '来月（らいげつ）です。', 'Khi nào anh Nam chuyển công tác đến Osaka?']]],
    ['ナムさん、大阪（おおさか）へ 行（い）っても、連絡（れんらく）して くださいね。', 'Anh Nam, sang Osaka rồi cũng nhớ liên lạc nhé.', [], '佐藤'],
    ['もちろん！ 大阪（おおさか）に 着（つ）いたら、すぐ 電話（でんわ）します。', 'Tất nhiên! Đến Osaka là tôi gọi ngay.', [
      ['ナムさんは 大阪（おおさか）に 着（つ）いたら、何（なに）を しますか。', 'すぐ 電話（でんわ）します。', 'Đến Osaka anh Nam sẽ làm gì?']], 'ナム'],
    ['時間（じかん）が あったら、大阪城（おおさかじょう）を 見（み）に 行（い）って ください。たこ焼（や）きも おいしいですよ。', 'Có thời gian thì đi xem thành Osaka nhé. Takoyaki cũng ngon lắm đấy.', [
      ['大阪（おおさか）では 何（なに）が おいしいですか。', 'たこ焼（や）きが おいしいです。', 'Ở Osaka món gì ngon?']], '田中'],
    ['はい！ いろいろ お世話（せわ）に なりました。', 'Vâng! Cảm ơn anh chị đã giúp đỡ tôi nhiều.', [], 'ナム'],
    ['雨（あめ）が 降（ふ）っても、ナムさんは 毎朝（まいあさ） 日本語（にほんご）を 勉強（べんきょう）します。大阪（おおさか）でも 頑張（がんば）ります。', 'Dù trời mưa, sáng nào anh Nam cũng học tiếng Nhật. Ở Osaka anh ấy cũng sẽ cố gắng.', [
      ['雨（あめ）の 日（ひ）も 日本語（にほんご）を 勉強（べんきょう）しますか。', 'はい、雨（あめ）が 降（ふ）っても 勉強（べんきょう）します。', 'Ngày mưa anh ấy cũng học tiếng Nhật à?']]]
  ],
  pov: { t: 'Nam nói với bạn thân Kenta (thể thông thường)', note: 'Lịch sự ～ます → thân mật: 転勤（てんきん）する, 電話（でんわ）するね, 頑張（がんば）るよ.', lines: [
    ['来月（らいげつ）、大阪（おおさか）へ 転勤（てんきん）する。', 'Tháng sau tớ chuyển công tác đến Osaka.'],
    ['大阪（おおさか）に 着（つ）いたら、すぐ 電話（でんわ）するね。', 'Đến Osaka tớ gọi ngay nhé.'],
    ['時間（じかん）が あったら、大阪城（おおさかじょう）を 見（み）に 行（い）く。たこ焼（や）きも 食（た）べたい！', 'Có thời gian tớ sẽ đi xem thành Osaka. Còn muốn ăn takoyaki nữa!'],
    ['大阪（おおさか）でも 日本語（にほんご）の 勉強（べんきょう）、頑張（がんば）るよ。', 'Ở Osaka tớ vẫn sẽ cố học tiếng Nhật.']] } }
];
const SPK_GENDER = { '田中': 'm', 'ナム': 'm', '健太': 'm', '部長': 'm', '医者': 'm', '駅員': 'm', '運転手': 'm', '佐藤': 'f', '店員': 'f', '局員': 'f', '銀行員': 'f', '女の人': 'f' };
const INPUT_LINKS = [
  ['Japanese podcast for beginners (Nihongo con Teppei)', 'https://podcasts.apple.com/podcast/id1471500012', 'Podcast toàn tiếng Nhật, mỗi tập vài phút, nói chậm và lặp lại nhiều. Hợp để nghe sâu: một tập nghe nhiều ngày.'],
  ['Comprehensible Japanese (YouTube)', 'https://www.youtube.com/@cijapanese', 'Video kể chuyện bằng tranh, có danh sách "Complete Beginner". Hiểu qua hình, không cần dịch.']
];

const CLIPS = {"f|わたし":["E1",0,3168,792],"f|わたしはナムです。":["E1",91872,6240,1560],"f|あなた":["E1",3168,2880,720],"f|あなたはがくせいですか。":["E1",98112,7584,1896],"f|あのひと":["E1",6048,3360,840],"f|あのひとはたなかさんです。":["E1",105696,7968,1992],"f|あのかた":["E1",9408,3456,864],"f|あのかたはどなたですか。":["E1",113664,7776,1944],"f|みなさん":["E1",12864,3072,768],"f|みなさん、おはようございます。":["E1",121440,7968,1992],"f|せんせい":["E1",15936,3840,960],"f|せんせい、ありがとうございました。":["E1",129408,8448,2112],"f|きょうし":["E1",19776,3264,816],"f|わたしはきょうしじゃありません。":["E1",137856,8928,2232],"f|がくせい":["E1",23040,3552,888],"f|わたしはがくせいです。":["E1",146784,7392,1848],"f|かいしゃいん":["E1",26592,4032,1008],"f|わたしはかいしゃいんです。":["E1",154176,7776,1944],"f|しゃいん":["E1",30624,3360,840],"f|ガスがいしゃのしゃいんです。":["E1",161952,9024,2256],"f|ぎんこういん":["E1",33984,4416,1104],"f|あにはぎんこういんです。":["E1",170976,7968,1992],"f|いしゃ":["E1",38400,2784,696],"f|ちちはいしゃです。":["E1",178944,6144,1536],"f|だいがく":["E1",41184,3552,888],"f|ハノイだいがくのがくせいです。":["E1",185088,9120,2280],"f|びょういん":["E1",44736,3648,912],"f|あのかたはさくらびょういんのいしゃです。":["E1",194208,12000,3000],"f|だれ":["E1",48384,2496,624],"f|あのひとはだれですか。":["E1",206208,7008,1752],"f|どなた":["E1",50880,2976,744],"f|しつれいですが、どなたですか。":["E1",213216,9408,2352],"f|～さい":["E1",53856,2496,624],"f|わたしはさんじゅっさいです。":["E1",222624,8640,2160],"f|なんさい":["E1",56352,3360,840],"f|おこさんはなんさいですか。":["E1",231264,8160,2040],"f|はじめまして":["E1",59712,4224,1056],"f|はじめまして。ナムです。":["E1",239424,7296,1824],"f|どうぞよろしくおねがいします":["E1",63936,8256,2064],"f|ベトナムからきました。どうぞよろしくおねがいします。":["E1",246720,15552,3888],"f|しつれいですが":["E1",72192,4608,1152],"f|しつれいですが、おなまえは？":["E1",262272,8256,2064],"f|おなまえ":["E1",76800,3456,864],"f|「おなまえは？」「ナムです。」":["E1",270528,11328,2832],"f|にほん":["E1",80256,3072,768],"f|にほんははじめてです。":["E1",281856,7104,1776],"f|ベトナム":["E1",83328,3648,912],"f|ベトナムからきました。":["E1",288960,5952,1488],"f|～じん":["E1",86976,2400,600],"f|わたしはベトナムじんです。":["E1",294912,8448,2112],"f|～さん":["E1",89376,2496,624],"f|たなかさんはかいしゃいんですか。":["E1",303360,9408,2352],"f|たなかさんはかいしゃいんです。":["E1",312768,8832,2208],"f|わたしはがくせいじゃありません。":["E1",321600,8352,2088],"f|たなかさんはせんせいではありません。":["E1",329952,10560,2640],"f|「たなかさんはかいしゃいんですか。」「はい、かいしゃいんです。」":["E1",340512,22944,5736],"f|「ナムさんはせんせいですか。」「いいえ、せんせいじゃありません。」":["E1",363456,22848,5712],"f|「わたしはかいしゃいんです。」「わたしもかいしゃいんです。」":["E1",386304,20640,5160],"f|わたしはガスがいしゃのしゃいんです。":["E1",406944,12000,3000],"f|「しつれいですが、おいくつですか。」「さんじゅっさいです。」":["E1",418944,19968,4992],"m2|はじめまして。たなかです。":["N1",199008,7104,1776],"m|はじめまして。ナムです。ベトナムからきました。":["N1",0,17568,4392],"m2|ナムさんはエンジニアですか。":["N1",206112,6720,1680],"m|いいえ、エンジニアじゃありません。えいぎょうです。":["N1",17568,18240,4560],"m2|そうですか。わたしもえいぎょうです。":["N1",212832,10080,2520],"m|どうぞよろしくおねがいします。":["N1",35808,8160,2040],"m2|こちらこそ、よろしくおねがいします。":["N1",222912,8448,2112],"f|ナムさんはベトナムじんです。ガスがいしゃのしゃいんです。":["L1",536544,16800,4200],"f|ナムさんはにほんじんですか。":["L1",553344,8064,2016],"m|いいえ、ベトナムじんです。":["N1",43968,8352,2088],"f|ナムさんはがくせいですか。":["L1",568896,7680,1920],"m|いいえ、がくせいじゃありません。しゃいんです。":["N1",52320,17664,4416],"f|ナムさんはぎんこうのしゃいんですか。":["L1",588480,9888,2472],"m|いいえ、ガスがいしゃのしゃいんです。":["N1",69984,13248,3312],"m2|あ、ナムさんですか。はじめまして。たなかです。":["N1",231360,12960,3240],"m|はじめまして。ナムです。どうぞよろしくおねがいします。":["N1",83232,20928,5232],"f|こんにちは。さとうです。わたしもえいぎょうです。よろしく！":["L1",637152,15648,3912],"f|さとうさんもえいぎょうですか。":["L1",652800,7872,1968],"m|はい、さとうさんもえいぎょうです。":["N1",104160,11232,2808],"f|さとうさんはにじゅうはっさいです。ナムさんはさんじゅっさいです。":["L1",669120,17184,4296],"f|さとうさんはなんさいですか。":["L1",686304,7968,1992],"m|にじゅうはっさいです。":["N1",115392,6336,1584],"f|ナムさんもにじゅうはっさいですか。":["L1",699456,9024,2256],"m|いいえ、さんじゅっさいです。":["N1",121728,8256,2064],"m|わたしはナムです。ベトナムじんです。ガスがいしゃのしゃいんです。":["N1",129984,31296,7824],"m|たなかさんとさとうさんもしゃいんです。":["N1",161280,13056,3264],"m|さとうさんはにじゅうはっさいです。わたしはさんじゅっさいです。":["N1",174336,24672,6168],"f|これ／それ／あれ":["E2",0,9984,2496],"f|それはなんですか。":["E2",98496,7968,1992],"f|この～／その～／あの～":["E2",9984,11040,2760],"f|このかさはだれのですか。":["E2",106464,8736,2184],"f|なん／なに":["E2",21024,6528,1632],"f|これはなんのほんですか。":["E2",115200,8736,2184],"f|ほん":["E2",27552,2496,624],"f|これはにほんごのほんです。":["E2",123936,9120,2280],"f|じしょ":["E2",30048,2784,696],"f|これはじしょですか。":["E2",133056,7392,1848],"f|ざっし":["E2",32832,3456,864],"f|それはくるまのざっしです。":["E2",140448,9216,2304],"f|しんぶん":["E2",36288,5760,1440],"f|あれはきょうのしんぶんですか。":["E2",149664,9696,2424],"f|めいし":["E2",42048,3360,840],"f|わたしのめいしです。どうぞ。":["E2",159360,9888,2472],"f|かさ":["E2",45408,2784,696],"f|このかさはわたしのです。":["E2",169248,8160,2040],"f|かばん":["E2",48192,2784,696],"f|そのかばんはたなかさんのです。":["E2",177408,9600,2400],"f|かぎ":["E2",50976,2784,696],"f|これはくるまのかぎです。":["E2",187008,8448,2112],"f|とけい":["E2",53760,3264,816],"f|このとけいはにほんのです。":["E2",195456,9216,2304],"f|けいたい":["E2",57024,3360,840],"f|それはわたしのけいたいです。":["E2",204672,9600,2400],"f|くるま":["E2",60384,2688,672],"f|あれはかいしゃのくるまです。":["E2",214272,8928,2232],"f|おみやげ":["E2",63072,3456,864],"f|ベトナムのおみやげです。どうぞ。":["E2",223200,10752,2688],"f|きもち":["E2",66528,3360,840],"f|ほんのきもちです。":["E2",233952,5664,1416],"f|そうです":["E2",69888,3456,864],"f|「じしょですか。」「はい、そうです。」":["E2",239616,14976,3744],"f|ちがいます":["E2",73344,3840,960],"f|「たなかさんですか。」「いいえ、ちがいます。」":["E2",254592,16608,4152],"f|あのう":["E2",77184,3264,816],"f|あのう、これ、どうぞ。":["E2",271200,7968,1992],"f|どうもありがとうございます":["E2",80448,8352,2088],"f|おみやげ、どうもありがとうございます。":["E2",279168,12576,3144],"f|おせわになります":["E2",88800,5472,1368],"f|これからおせわになります。":["E2",291744,7968,1992],"f|こちらこそ":["E2",94272,4224,1056],"f|「よろしくおねがいします。」「こちらこそ。」":["E2",299712,15072,3768],"f|これはじしょです。":["E2",314784,6432,1608],"f|このほんはわたしのです。":["E2",321216,8160,2040],"f|「それはめいしですか。」「はい、そうです。」":["E2",329376,18240,4560],"f|「これは9ですか、7ですか。」「9です。」":["E2",347616,18720,4680],"f|これはくるまのざっしです。":["E2",366336,8448,2112],"f|そのかさはわたしのです。":["E2",374784,8448,2112],"m2|はい。どなたですか。":["N2",116928,5664,1416],"m|となりのナムです。これからおせわになります。":["N2",0,17568,4392],"m2|あ、たなかです。よろしくおねがいします。":["N2",122592,9312,2328],"m|あのう、これ、ほんのきもちです。どうぞ。":["N2",17568,16320,4080],"m2|どうもありがとうございます。これはなんですか。":["N2",131904,16512,4128],"m|コーヒーです。ベトナムのコーヒーです。":["N2",33888,14304,3576],"m2|そうですか。どうもありがとうございます。":["N2",148416,10560,2640],"f|ナムさん、それはなんですか。":["L2",487584,8640,2160],"m|これですか。ベトナムのコーヒーです。おみやげです。どうぞ。":["N2",48192,27840,6960],"f|ナムさんのおみやげはなんですか。":["L2",513984,9120,2280],"m|ベトナムのコーヒーです。":["N2",76032,8064,2016],"f|そのコーヒーはおみやげですか。":["L2",529728,9216,2304],"m|はい、おみやげです。":["N2",84096,7488,1872],"f|それはにほんのコーヒーですか。":["L2",545088,8736,2184],"m|いいえ、ベトナムのコーヒーです。":["N2",91584,11520,2880],"f|わあ、ありがとうございます！":["L2",563424,9312,2328],"m2|あれ？このかばんはだれのですか。":["N2",158976,9216,2304],"f|あ、それ、わたしのです。":["L2",583392,8064,2016],"f|そのかばんはだれのですか。":["L2",591456,8448,2112],"m|さとうさんのです。":["N2",103104,5760,1440],"f|そのかばんはたなかさんのですか。":["L2",604704,9696,2424],"m|いいえ、さとうさんのです。":["N2",108864,8064,2016],"f|ナムさんのおみやげはベトナムのコーヒーです。":["L2",622272,12480,3120],"f|あのかばんはわたしのです。たなかさんのじゃありません。":["L2",634752,15168,3792],"f|ここ／そこ／あそこ":["E3",0,11712,2928],"f|トイレはあそこです。":["E3",92544,7104,1776],"f|どこ":["E3",11712,3168,792],"f|すみません、えきはどこですか。":["E3",99648,11232,2808],"f|こちら":["E3",14880,3264,816],"f|こちらへどうぞ。":["E3",110880,4704,1176],"f|どちら":["E3",18144,2976,744],"f|かいしゃはどちらですか。":["E3",115584,7680,1920],"f|おくに":["E3",21120,2880,720],"f|おくにはどちらですか。":["E3",123264,7584,1896],"f|かいしゃ":["E3",24000,3456,864],"f|かいしゃはとうきょうです。":["E3",130848,7680,1920],"f|うち":["E3",27456,2784,696],"f|うちはどこですか。":["E3",138528,6720,1680],"f|しょくどう":["E3",30240,4128,1032],"f|しょくどうはにかいです。":["E3",145248,7776,1944],"f|かいぎしつ":["E3",34368,4224,1056],"f|かいぎしつはどこですか。":["E3",153024,8256,2064],"f|うけつけ":["E3",38592,3744,936],"f|うけつけはいっかいです。":["E3",161280,8256,2064],"f|おてあらい":["E3",42336,3552,888],"f|すみません、おてあらいはどこですか。":["E3",169536,12864,3216],"f|エレベーター":["E3",45888,4608,1152],"f|エレベーターはあちらです。":["E3",182400,8256,2064],"f|～かい／～がい":["E3",50496,5376,1344],"f|くつうりばはさんがいです。":["E3",190656,8832,2208],"f|うりば":["E3",55872,3072,768],"f|ワインうりばはちかです。":["E3",199488,8160,2040],"f|でんわ":["E3",58944,3264,816],"f|でんわはどこですか。":["E3",207648,7776,1944],"f|いくら":["E3",62208,2880,720],"f|これはいくらですか。":["E3",215424,7200,1800],"f|～えん":["E3",65088,2400,600],"f|このペンはひゃくえんです。":["E3",222624,8064,2016],"f|ひゃく":["E3",67488,2880,720],"f|ひゃくえんショップはどこですか。":["E3",230688,9216,2304],"f|せん":["E3",70368,2976,744],"f|ぜんぶでせんえんです。":["E3",239904,7392,1848],"f|まん":["E3",73344,2304,576],"f|いちまんえんでおねがいします。":["E3",247296,9312,2328],"f|みせてください":["E3",75648,4992,1248],"f|すみません、あのとけいをみせてください。":["E3",256608,12864,3216],"f|じゃ、これをください":["E3",80640,7200,1800],"f|じゃ、これをください。":["E3",269472,6336,1584],"f|いらっしゃいませ":["E3",87840,4704,1176],"f|「いらっしゃいませ。」「すみません、くつうりばはどこですか。」":["E3",275808,20832,5208],"f|ここはしょくどうです。":["E3",296640,7200,1800],"f|でんわはにかいです。":["E3",303840,7680,1920],"f|「これはどこのとけいですか。」「にほんのとけいです。」":["E3",311520,20736,5184],"f|「これはいくらですか。」「さんぜんえんです。」":["E3",332256,16608,4152],"m|すみません。くつうりばはどこですか。":["N3",0,15072,3768],"f|さんがいです。":["L3",379680,4608,1152],"m|すみません、そのくつをみせてください。":["N3",15072,14496,3624],"f|はい、どうぞ。":["L3",394848,4608,1152],"m|これはどこのくつですか。":["N3",29568,10752,2688],"f|イタリアのくつです。":["L3",406272,6144,1536],"m|いくらですか。":["N3",40320,4608,1152],"f|いちまんはっせんえんです。":["L3",416160,7296,1824],"m|じゃ、これをください。":["N3",44928,6432,1608],"m|すみません、しょくどうはどこですか。":["N3",51360,13152,3288],"f|ちかです。エレベーターはあちらです。":["L3",439488,12672,3168],"f|しょくどうはどこですか。":["L3",452160,6912,1728],"m|ちかです。":["N3",64512,3552,888],"f|しょくどうはさんがいですか。":["L3",462528,7872,1968],"m|いいえ、ちかです。":["N3",68064,6432,1608],"f|しょくどうのカレーはごひゃくえんです。コーヒーはひゃくえんです。":["L3",476544,18048,4512],"f|カレーはいくらですか。":["L3",494592,7296,1824],"m|ごひゃくえんです。":["N3",74496,5184,1296],"f|コーヒーはにひゃくえんですか。":["L3",506400,8736,2184],"m|いいえ、ひゃくえんです。":["N3",79680,7680,1920],"m|じゃ、カレーをください。":["N3",87360,7296,1824],"f|ナムさんはなにをかいますか。":["L3",529152,8448,2112],"m|カレーです。":["N3",94656,3744,936],"f|ナムさんはすしをかいますか。":["L3",541344,9024,2256],"m|いいえ、カレーです。":["N3",98400,6528,1632],"f2|はい、ごひゃくえんです。ありがとうございます。":["N3",148320,14880,3720],"m|かいしゃのしょくどうはちかです。":["N3",104928,11904,2976],"m|カレーはごひゃくえんです。コーヒーはひゃくえんです。":["N3",116832,21216,5304],"m|わたしはカレーをかいました。":["N3",138048,10272,2568],"f|いま":["E4",0,2400,600],"f|いまなんじですか。":["E4",117792,5856,1464],"f|～じ":["E4",2400,2304,576],"f|いまくじです。":["E4",123648,5088,1272],"f|～ふん／～ぷん":["E4",4704,9408,2352],"f|いまよじじゅっぷんです。":["E4",128736,6816,1704],"f|はん":["E4",14112,2592,648],"f|かいぎはにじはんからです。":["E4",135552,8352,2088],"f|ごぜん":["E4",16704,3456,864],"f|ごぜんじゅうじです。":["E4",143904,5856,1464],"f|ごご":["E4",20160,3072,768],"f|ごごさんじにきます。":["E4",149760,7776,1944],"f|おきます":["E4",23232,3936,984],"f|まいあさろくじにおきます。":["E4",157536,11904,2976],"f|ねます":["E4",27168,3360,840],"f|まいばんじゅういちじにねます。":["E4",169440,12480,3120],"f|はたらきます":["E4",30528,4800,1200],"f|くじからろくじまではたらきます。":["E4",181920,11520,2880],"f|やすみます":["E4",35328,4416,1104],"f|にちようびはやすみます。":["E4",193440,8736,2184],"f|べんきょうします":["E4",39744,5376,1344],"f|まいばんべんきょうします。":["E4",202176,7968,1992],"f|おわります":["E4",45120,4224,1056],"f|しごとはろくじにおわります。":["E4",210144,10560,2640],"f|あさ":["E4",49344,2976,744],"f|あさはろくじにおきます。":["E4",220704,9408,2352],"f|ひる":["E4",52320,2784,696],"f|ひるやすみはじゅうにじからです。":["E4",230112,11712,2928],"f|ばん":["E4",55104,2496,624],"f|こんばんははたらきません。":["E4",241824,8160,2040],"f|きょう":["E4",57600,2592,648],"f|きょうはなんようびですか。":["E4",249984,7872,1968],"f|あした":["E4",60192,3360,840],"f|あしたはやすみです。":["E4",257856,6816,1704],"f|きのう":["E4",63552,3456,864],"f|きのうははたらきましたか。":["E4",264672,8352,2088],"f|まいにち":["E4",67008,4224,1056],"f|まいにちはちじからはたらきます。":["E4",273024,12096,3024],"f|やすみ":["E4",71232,3552,888],"f|やすみはなんようびですか。":["E4",285120,8928,2232],"f|げつようび":["E4",74784,4608,1152],"f|げつようびからはたらきます。":["E4",294048,9216,2304],"f|かようび":["E4",79392,3744,936],"f|かようびはなんじまではたらきますか。":["E4",303264,12672,3168],"f|すいようび":["E4",83136,4704,1176],"f|すいようびはやすみです。":["E4",315936,8832,2208],"f|もくようび":["E4",87840,4320,1080],"f|もくようびにきます。":["E4",324768,7488,1872],"f|きんようび":["E4",92160,4512,1128],"f|きんようびはごじまではたらきます。":["E4",332256,12096,3024],"f|どようび":["E4",96672,3552,888],"f|どようびもはたらきます。":["E4",344352,7776,1944],"f|にちようび":["E4",100224,4512,1128],"f|にちようびはどうですか。":["E4",352128,8256,2064],"f|～から～まで":["E4",104736,4800,1200],"f|ぎんこうはくじからさんじまでです。":["E4",360384,12096,3024],"f|たいへんですね":["E4",109536,4512,1128],"f|「まいにちじゅうじまではたらきます。」「たいへんですね。」":["E4",372480,20352,5088],"f|ばんごう":["E4",114048,3744,936],"f|でんわばんごうはなんばんですか。":["E4",392832,11232,2808],"f|「いまなんじですか。」「くじはんです。」":["E4",404064,14400,3600],"f|きのうべんきょうしませんでした。":["E4",418464,9216,2304],"f|しちじにおきます。":["E4",427680,6912,1728],"f|あしたはたらきます。":["E4",434592,7392,1848],"f|くじからごじまではたらきます。":["E4",441984,10464,2616],"f|ぎんこうはなんじからなんじまでですか。":["E4",452448,12864,3216],"f|ぎんこうのやすみはどようびとにちようびです。":["E4",465312,15936,3984],"f|たいへんですね。":["E4",481248,4416,1104],"m2|ナムさん、まいあさなんじにおきますか。":["N4",131424,10368,2592],"m|ろくじにおきます。かいしゃははちじからです。":["N4",0,20064,5016],"m2|なんじまではたらきますか。":["N4",141792,6912,1728],"m|ろくじまでです。どようびもはたらきます。":["N4",20064,18912,4728],"m2|そうですか。たいへんですね。":["N4",148704,8256,2064],"f|ナムさんのかいしゃはくじからろくじまでです。":["L4",545280,13344,3336],"f|かいしゃはなんじからなんじまでですか。":["L4",558624,10944,2736],"m|くじからろくじまでです。":["N4",38976,9696,2424],"f|ナムさん、きょうはなんじまではたらきますか。":["L4",576864,12288,3072],"m|はちじまでです。":["N4",48672,5760,1440],"f|ナムさんはきょうなんじまではたらきますか。":["L4",594144,11904,2976],"f|ろくじまではたらきますか。":["L4",606048,7584,1896],"m|いいえ、はちじまでです。":["N4",54432,8544,2136],"f|えっ、はちじまで？たいへんですね。":["L4",621792,13536,3384],"f|きのうもはちじまではたらきました。いちじにねました。":["L4",635328,15456,3864],"f|ナムさんはきのうなんじにねましたか。":["L4",650784,10752,2688],"m|いちじにねました。":["N4",62976,6912,1728],"f|きのうはじゅういちじにねましたか。":["L4",666816,9888,2472],"m|いいえ、いちじにねました。":["N4",69888,10176,2544],"f|あしたもはたらきますか。":["L4",685056,6432,1608],"m|いいえ、あしたはやすみです。":["N4",80064,11136,2784],"m|きのう、わたしははちじまではたらきました。":["N4",91200,16320,4080],"m|きょうもはちじまではたらきます。あしたはやすみです。":["N4",107520,23904,5976],"f|いきます":["E5",0,3936,984],"f|あしたおおさかへいきます。":["E5",91584,8448,2112],"f|きます":["E5",3936,3648,912],"f|たなかさんはらいしゅうきます。":["E5",100032,9312,2328],"f|かえります":["E5",7584,4608,1152],"f|なんじにうちへかえりますか。":["E5",109344,9024,2256],"f|えき":["E5",12192,2976,744],"f|えきまであるいてじゅっぷんです。":["E5",118368,9120,2280],"f|でんしゃ":["E5",15168,3744,936],"f|でんしゃでかいしゃへいきます。":["E5",127488,8160,2040],"f|ちかてつ":["E5",18912,4704,1176],"f|ちかてつでいきます。":["E5",135648,6048,1512],"f|しんかんせん":["E5",23616,4992,1248],"f|しんかんせんできょうとへいきました。":["E5",141696,10272,2568],"f|バス":["E5",28608,2880,720],"f|バスでえきへいきます。":["E5",151968,7968,1992],"f|タクシー":["E5",31488,3552,888],"f|タクシーでかえります。":["E5",159936,7200,1800],"f|ひこうき":["E5",35040,3840,960],"f|ひこうきでベトナムへかえります。":["E5",167136,10176,2544],"f|あるいて":["E5",38880,3552,888],"f|あるいてかえります。":["E5",177312,6048,1512],"f|ともだち":["E5",42432,3936,984],"f|ともだちとおおさかへいきます。":["E5",183360,9504,2376],"f|かぞく":["E5",46368,3360,840],"f|かぞくとにほんへきました。":["E5",192864,9504,2376],"f|ひとりで":["E5",49728,3456,864],"f|ひとりでいきます。":["E5",202368,5472,1368],"f|せんしゅう":["E5",53184,4416,1104],"f|せんしゅうとうきょうへいきました。":["E5",207840,10368,2592],"f|らいしゅう":["E5",57600,4128,1032],"f|らいしゅうのげつようびにきます。":["E5",218208,10368,2592],"f|らいげつ":["E5",61728,3840,960],"f|らいげつくにへかえります。":["E5",228576,9792,2448],"f|らいねん":["E5",65568,3168,792],"f|らいねんにほんへいきます。":["E5",238368,7584,1896],"f|たんじょうび":["E5",68736,4128,1032],"f|「たんじょうびはいつですか。」「しがつようかです。」":["E5",245952,19872,4968],"f|いつ":["E5",72864,2592,648],"f|いつにほんへきましたか。":["E5",265824,8544,2136],"f|～ばんせん":["E5",75456,3648,912],"f|おおさかゆきはなんばんせんですか。":["E5",274368,11040,2760],"f|つぎの":["E5",79104,3264,816],"f|つぎのでんしゃはなんじですか。":["E5",285408,9984,2496],"f|ふつう":["E5",82368,3840,960],"f|このでんしゃはふつうですか。":["E5",295392,9024,2256],"f|どういたしまして":["E5",86208,5376,1344],"f|「ありがとうございました。」「どういたしまして。」":["E5",304416,14208,3552],"f|らいしゅうおおさかへいきます。":["E5",318624,8256,2064],"f|「にちようびどこへいきましたか。」「どこもいきませんでした。」":["E5",326880,21696,5424],"f|えきからあるいてかえりました。":["E5",348576,8928,2232],"f|ともだちとにほんへきました。":["E5",357504,8832,2208],"f|「おたんじょうびはいつですか。」「しがつようかです。」":["E5",366336,18816,4704],"f|このでんしゃはおおさかへいきませんよ。":["E5",385152,10656,2664],"m|すみません。おおさかまでいくらですか。":["N5",0,15072,3768],"m2|ごひゃくろくじゅうえんです。":["N5",129504,6336,1584],"m|おおさかはなんばんせんですか。":["N5",15072,10848,2712],"m2|ごばんせんです。":["N5",135840,4032,1008],"m|あのでんしゃはおおさかへいきますか。":["N5",25920,13344,3336],"m2|いいえ、いきません。つぎのでんしゃですよ。":["N5",139872,11520,2880],"m|そうですか。どうもありがとうございました。":["N5",39264,14400,3600],"m2|どういたしまして。":["N5",151392,4128,1032],"f|ナムさん、しゅうまつはどこへいきますか。":["L5",525984,11520,2880],"m|きょうとへいきます。":["N5",53664,6240,1560],"f|ナムさんはしゅうまつどこへいきますか。":["L5",542688,11424,2856],"f|おおさかへいきますか。":["L5",554112,6144,1536],"m|いいえ、きょうとへいきます。":["N5",59904,10176,2544],"f|へえ、いいですね！ひとりで？":["L5",568992,11328,2832],"m|いいえ、ともだちといきます。しんかんせんでいきます。":["N5",70080,22560,5640],"f|ナムさんはだれといきますか。":["L5",596544,8160,2040],"m|ともだちといきます。":["N5",92640,7488,1872],"f|ひとりでいきますか。":["L5",610176,5856,1464],"m|いいえ、ともだちといきます。":["N5",100128,10752,2688],"f|なにでいきますか。":["L5",624960,5568,1392],"m|しんかんせんでいきます。":["N5",110880,8352,2088],"f|ふたりはどようびのあさいきます。にちようびのよるとうきょうへかえります。":["L5",636576,21696,5424],"f|いつとうきょうへかえりますか。":["L5",658272,7968,1992],"m|にちようびのよるかえります。":["N5",119232,10272,2568],"f|ナムさん、おみやげ、おねがいしますね！":["L5",674880,10368,2592],"f|せんしゅう、ナムさんはともだちときょうとへいきました。":["L5",685248,14496,3624],"f|しんかんせんでいきました。":["L5",699744,7008,1752],"f|にちようびのよるとうきょうへかえりました。":["L5",706752,11520,2880],"f|たべます":["E6",0,3648,912],"f|まいあさパンをたべます。":["E6",116448,7488,1872],"f|のみます":["E6",3648,3744,936],"f|なにをのみますか。":["E6",123936,6240,1560],"f|すいます":["E6",7392,4032,1008],"f|「たばこをすいますか。」「いいえ、すいません。」":["E6",130176,16896,4224],"f|みます":["E6",11424,3360,840],"f|しゅうまつはえいがをみます。":["E6",147072,8064,2016],"f|ききます":["E6",14784,3840,960],"f|まいあさにほんのおんがくをききます。":["E6",155136,11424,2856],"f|よみます":["E6",18624,3744,936],"f|でんしゃでほんをよみます。":["E6",166560,7776,1944],"f|かきます":["E6",22368,3840,960],"f|まいにちメールをかきます。":["E6",174336,7584,1896],"f|かいます":["E6",26208,3744,936],"f|コンビニでみずをかいます。":["E6",181920,8160,2040],"f|とります":["E6",29952,3552,888],"f|ここでしゃしんをとりましょう。":["E6",190080,8352,2088],"f|あいます":["E6",33504,3552,888],"f|えきでともだちにあいます。":["E6",198432,7968,1992],"f|します":["E6",37056,3456,864],"f|しゅうまつ、テニスをしませんか。":["E6",206400,9696,2424],"f|ごはん":["E6",40512,2976,744],"f|まいあさごはんをたべます。":["E6",216096,7968,1992],"f|ひるごはん":["E6",43488,4032,1008],"f|いっしょにひるごはんをたべませんか。":["E6",224064,9888,2472],"f|たまご":["E6",47520,3168,792],"f|まいあさたまごをたべます。":["E6",233952,8448,2112],"f|にく":["E6",50688,2688,672],"f|にくはたべません。":["E6",242400,5664,1416],"f|さかな":["E6",53376,3552,888],"f|まいにちさかなをたべます。":["E6",248064,8160,2040],"f|やさい":["E6",56928,3072,768],"f|まいにちやさいをたべます。":["E6",256224,8352,2088],"f|くだもの":["E6",60000,3264,816],"f|みせでくだものをかいます。":["E6",264576,8160,2040],"f|みず":["E6",63264,2592,648],"f|みずをください。":["E6",272736,4800,1200],"f|おちゃ":["E6",65856,2784,696],"f|おちゃをどうぞ。":["E6",277536,4224,1056],"f|コーヒー":["E6",68640,3552,888],"f|コーヒーはいかがですか。":["E6",281760,6912,1728],"f|ビール":["E6",72192,2784,696],"f|とりあえずビールください。":["E6",288672,7008,1752],"f|おさけ":["E6",74976,3264,816],"f|おさけはのみますか。":["E6",295680,6624,1656],"f|えいが":["E6",78240,2784,696],"f|いっしょにえいがをみませんか。":["E6",302304,8448,2112],"f|しゃしん":["E6",81024,3456,864],"f|みんなでしゃしんをとりましょう。":["E6",310752,7968,1992],"f|みせ":["E6",84480,2592,648],"f|あのみせでひるごはんをたべます。":["E6",318720,10080,2520],"f|いっしょに":["E6",87072,3456,864],"f|いっしょにかえりませんか。":["E6",328800,6912,1728],"f|ちょっと":["E6",90528,3072,768],"f|「こんばん、いっしょにビールをのみませんか。」「こんばんはちょっと…。」":["E6",335712,23232,5808],"f|いつも":["E6",93600,2976,744],"f|いつもえきでコーヒーをかいます。":["E6",358944,9984,2496],"f|ときどき":["E6",96576,3936,984],"f|ときどきりょうりをします。":["E6",368928,7776,1944],"f|それから":["E6",100512,3648,912],"f|あさごはんをたべます。それからかいしゃへいきます。":["E6",376704,17952,4488],"f|いいですね":["E6",104160,3936,984],"f|「いっしょにいきませんか。」「いいですね。」":["E6",394656,14496,3624],"f|わかりました":["E6",108096,4128,1032],"f|「あしたはくじからです。」「わかりました。」":["E6",409152,14880,3720],"f|またこんど":["E6",112224,4224,1056],"f|じゃ、またこんど。":["E6",424032,5376,1344],"f|しゅうまつ、テニスをします。":["E6",429408,8064,2016],"f|にちようびなにをしますか。":["E6",437472,8352,2088],"f|これはなににつかいますか。":["E6",445824,8064,2016],"f|えきでしんぶんをかいます。":["E6",453888,7776,1944],"f|いっしょにきょうとへいきませんか。":["E6",461664,8832,2208],"f|「いっしょにいきませんか。」「ええ、いきましょう。」":["E6",470496,14496,3624],"m2|ナムさん、いっしょにひるごはんをたべませんか。":["N6",99072,10656,2664],"m|いいですね。どこでたべますか。":["N6",0,11808,2952],"m2|えきのみせでたべましょう。":["N6",109728,6336,1584],"m|ええ、いきましょう。":["N6",11808,6240,1560],"m2|それから、こんばんいっしょにおさけをのみませんか。":["N6",116064,12096,3024],"m|こんばんですか。うーん、こんばんはちょっと…。":["N6",18048,20544,5136],"m2|そうですか。じゃ、またこんど。":["N6",128160,8352,2088],"f|ナムさん、いっしょにひるごはんをたべませんか。":["L6",673632,12192,3048],"f|えきのまえのラーメンやでたべましょう。":["L6",685824,9216,2304],"f|ふたりはどこでひるごはんをたべますか。":["L6",695040,10560,2640],"m|えきのまえのラーメンやでたべます。":["N6",38592,13344,3336],"f|なにをたべますか。":["L6",714432,5664,1416],"m|ラーメンをたべます。":["N6",51936,7776,1944],"f|それから、こんばんみんなでカラオケにいきませんか。":["L6",725856,14112,3528],"m|こんばんですか…。すみません、ちょっと…。":["N6",59712,16704,4176],"f|ナムさんはこんばんカラオケにいきますか。":["L6",751680,11136,2784],"m|いいえ、いきません。":["N6",76416,6144,1536],"f|そうですか。じゃ、またこんど。":["L6",768864,10272,2568],"f|ナムさんはこんばんうちでにほんごをべんきょうします。":["L6",779136,14784,3696],"f|ナムさんはこんばんなにをしますか。":["L6",793920,10464,2616],"m|にほんごをべんきょうします。":["N6",82560,8832,2208],"f|どこでべんきょうしますか。":["L6",811008,6912,1728],"m|うちでべんきょうします。":["N6",91392,7680,1920],"f|きのう、ナムさんはさとうさんとえきのまえでラーメンをたべました。":["L6",823968,17856,4464],"f|よる、カラオケにいきませんでした。":["L6",841824,9888,2472],"f|うちでにほんごをべんきょうしました。":["L6",851712,9312,2328],"f|きります":["E7",0,3840,960],"f|はさみでかみをきります。":["E7",102528,8928,2232],"f|おくります":["E7",3840,4416,1104],"f|かぞくにメールをおくります。":["E7",111456,9216,2304],"f|あげます":["E7",8256,3936,984],"f|ともだちにはなをあげました。":["E7",120672,8736,2184],"f|もらいます":["E7",12192,4512,1128],"f|たなかさんにおみやげをもらいました。":["E7",129408,10272,2568],"f|かします":["E7",16704,4032,1008],"f|たなかさんにかさをかしました。":["E7",139680,8832,2208],"f|かります":["E7",20736,4032,1008],"f|ともだちにほんをかりました。":["E7",148512,8928,2232],"f|おしえます":["E7",24768,4704,1176],"f|たなかさんにベトナムごをおしえます。":["E7",157440,10752,2688],"f|ならいます":["E7",29472,4608,1152],"f|たなかさんににほんごをならいます。":["E7",168192,10752,2688],"f|かけます":["E7",34080,4128,1032],"f|まいばんかぞくにでんわをかけます。":["E7",178944,10944,2736],"f|はな":["E7",38208,2688,672],"f|たんじょうびにはなをもらいました。":["E7",189888,9504,2376],"f|プレゼント":["E7",40896,3936,984],"f|これ、プレゼントです。どうぞ。":["E7",199392,9984,2496],"f|にもつ":["E7",44832,3360,840],"f|くにへにもつをおくります。":["E7",209376,8928,2232],"f|おかね":["E7",48192,4416,1104],"f|ともだちにおかねをかしました。":["E7",218304,9600,2400],"f|きっぷ":["E7",52608,3456,864],"f|えきできっぷをかいます。":["E7",227904,8160,2040],"f|ちち":["E7",56064,2976,744],"f|ちちにとけいをもらいました。":["E7",236064,8448,2112],"f|はは":["E7",59040,3168,792],"f|ははにでんわをかけます。":["E7",244512,8640,2160],"f|おとうさん":["E7",62208,3840,960],"f|おとうさんはおげんきですか。":["E7",253152,8832,2208],"f|おかあさん":["E7",66048,3936,984],"f|おかあさんによろしく。":["E7",261984,7584,1896],"f|もう":["E7",69984,2784,696],"f|もうひるごはんをたべましたか。":["E7",269568,9408,2352],"f|まだ":["E7",72768,2592,648],"f|「もうおくりましたか。」「いいえ、まだです。」":["E7",278976,16128,4032],"f|いらっしゃい":["E7",75360,3840,960],"f|いらっしゃい。どうぞおあがりください。":["E7",295104,12288,3072],"f|しつれいします":["E7",79200,5376,1344],"f|しつれいします。":["E7",307392,5088,1272],"f|いかがですか":["E7",84576,4800,1200],"f|おちゃはいかがですか。":["E7",312480,7008,1752],"f|いただきます":["E7",89376,4800,1200],"f|いただきます！":["E7",319488,4704,1176],"f|ごちそうさまでした":["E7",94176,6048,1512],"f|ごちそうさまでした。どうもありがとうございました。":["E7",324192,15744,3936],"f|～ご":["E7",100224,2304,576],"f|「Cảmơn」はにほんごでなんですか。":["E7",339936,14880,3720],"f|はしでたべます。":["E7",354816,6144,1536],"f|にほんごでレポートをかきます。":["E7",360960,9504,2376],"f|「『Cảmơn』はにほんごでなんですか。」「『ありがとう』です。」":["E7",370464,20544,5136],"f|たなかさんにほんをかりました。":["E7",391008,9312,2328],"f|ちちからとけいをもらいました。":["E7",400320,8640,2160],"f|「もうひるごはんをたべましたか。」「いいえ、まだです。」":["E7",408960,19008,4752],"m2|いらっしゃい。どうぞおあがりください。":["N7",117312,8352,2088],"m|しつれいします。あのう、これ、ベトナムのおみやげです。":["N7",0,23904,5976],"m|ノンラーです。ベトナムのぼうしです。":["N7",23904,16128,4032],"m2|「ノンラー」はにほんごでなんですか。":["N7",125664,8640,2160],"m|「かさ」です。":["N7",40032,3648,912],"m2|そうですか。コーヒーはいかがですか。":["N7",134304,9792,2448],"m|ありがとうございます。いただきます。":["N7",43680,11040,2760],"f|きょうはさとうさんのたんじょうびです。":["L7",568896,10368,2592],"f|きょうはだれのたんじょうびですか。":["L7",579264,8736,2184],"m|さとうさんのたんじょうびです。":["N7",54720,9600,2400],"m|さとうさん、おたんじょうびおめでとうございます。これ、どうぞ。":["N7",64320,22560,5640],"f|わあ、はな！ありがとう！":["L7",612672,10176,2544],"f|ナムさんはさとうさんになにをあげましたか。":["L7",622848,12384,3096],"m|はなをあげました。":["N7",86880,4896,1224],"f|たなかさんはケーキをあげました。":["L7",640320,9408,2352],"f|たなかさんはなにをあげましたか。":["L7",649728,9216,2304],"m|ケーキをあげました。":["N7",91776,6720,1680],"f|ナムさん、「はな」はベトナムごでなんですか。":["L7",664320,15648,3912],"m|「hoa」です。":["N7",98496,4224,1056],"f|さとうさんはだれにベトナムごをならいましたか。":["L7",684480,13248,3312],"m|ナムさんにならいました。":["N7",102720,7104,1776],"f|さんにんはもうケーキをたべました。":["L7",703968,10368,2592],"f|さんにんはもうケーキをたべましたか。":["L7",714336,11136,2784],"m|はい、もうたべました。":["N7",109824,7488,1872],"f|わたしはナムさんにはなをもらいました。":["L7",732768,11136,2784],"f|たなかさんにケーキをもらいました。":["L7",743904,9120,2280],"f|ナムさんはわたしにベトナムごをおしえました。":["L7",753024,13056,3264],"f|きれい［な］":["E8",0,2688,672],"f|このこうえんはきれいですね。":["E8",115488,8064,2016],"f|しずか":["E8",2688,3552,888],"f|しずかなまちです。":["E8",123552,5568,1392],"f|にぎやか［な］":["E8",6240,3744,936],"f|ハノイはにぎやかなまちです。":["E8",129120,8448,2112],"f|ゆうめい":["E8",9984,3648,912],"f|ここはゆうめいなおてらです。":["E8",137568,8928,2232],"f|しんせつ":["E8",13632,4032,1008],"f|にほんのひとはしんせつです。":["E8",146496,8448,2112],"f|げんき":["E8",17664,3552,888],"f|おげんきですか。":["E8",154944,4608,1152],"f|ひま":["E8",21216,2880,720],"f|こんしゅうのどようび、ひまですか。":["E8",159552,9216,2304],"f|べんり":["E8",24096,3264,816],"f|コンビニはべんりです。":["E8",168768,7104,1776],"f|おおきい":["E8",27360,3552,888],"f|おおきいかいしゃですね。":["E8",175872,7104,1776],"f|ちいさい":["E8",30912,3456,864],"f|ちいさいみせですが、おいしいです。":["E8",182976,11712,2928],"f|あたらしい":["E8",34368,4032,1008],"f|あたらしいけいたいですね。":["E8",194688,7872,1968],"f|ふるい":["E8",38400,2976,744],"f|このくるまはふるいです。":["E8",202560,7488,1872],"f|いい（よい）":["E8",41376,2688,672],"f|いいてんきですね。":["E8",210048,5664,1416],"f|わるい":["E8",44064,2784,696],"f|きょうはてんきがわるいです。":["E8",215712,8832,2208],"f|あつい":["E8",46848,3360,840],"f|きょうはあついですね。":["E8",224544,6912,1728],"f|さむい":["E8",50208,3072,768],"f|とうきょうのふゆはさむいです。":["E8",231456,9312,2328],"f|むずかしい":["E8",53280,4320,1080],"f|にほんごはむずかしいですが、おもしろいです。":["E8",240768,13440,3360],"f|やさしい":["E8",57600,3648,912],"f|このほんはやさしいです。":["E8",254208,8160,2040],"f|たかい":["E8",61248,2880,720],"f|とうきょうのホテルはたかいです。":["E8",262368,9120,2280],"f|やすい":["E8",64128,2976,744],"f|このみせはやすいです。":["E8",271488,7776,1944],"f|いそがしい":["E8",67104,4224,1056],"f|こんしゅうはいそがしいです。":["E8",279264,8640,2160],"f|たのしい":["E8",71328,3360,840],"f|にほんのせいかつはたのしいです。":["E8",287904,9696,2424],"f|おいしい":["E8",74688,3552,888],"f|このラーメンはおいしいですね。":["E8",297600,8928,2232],"f|とても":["E8",78240,3072,768],"f|とてもおいしいです。":["E8",306528,5856,1464],"f|あまり～ない":["E8",81312,3840,960],"f|あまりたかくないです。":["E8",312384,6720,1680],"f|どう":["E8",85152,2496,624],"f|にほんのせいかつはどうですか。":["E8",319104,9216,2304],"f|どんな～":["E8",87648,3072,768],"f|ハノイはどんなまちですか。":["E8",328320,8160,2040],"f|そして":["E8",90720,3456,864],"f|やすいです。そしておいしいです。":["E8",336480,12096,3024],"f|しごと":["E8",94176,3648,912],"f|しごとはどうですか。":["E8",348576,6240,1560],"f|せいかつ":["E8",97824,4128,1032],"f|とうきょうのせいかつはべんりです。":["E8",354816,9600,2400],"f|そろそろしつれいします":["E8",101952,7296,1824],"f|あ、もうくじですね。そろそろしつれいします。":["E8",364416,18816,4704],"f|またいらっしゃってください":["E8",109248,6240,1560],"f|またいらっしゃってください。":["E8",383232,6048,1512],"f|このまちはしずかです。":["E8",389280,7296,1824],"f|このまちはしずかじゃありません。":["E8",396576,8736,2184],"f|このりょうりはおいしいです。":["E8",405312,8352,2088],"f|このみせはたかくないです。":["E8",413664,8160,2040],"f|あまりさむくないです。":["E8",421824,6624,1656],"f|にほんのたべものはおいしいですが、たかいです。":["E8",428448,13632,3408],"m2|ナムさん、にほんのせいかつはどうですか。":["N8",176640,10368,2592],"m|とてもたのしいです。":["N8",0,6144,1536],"m2|しごとはどうですか。":["N8",187008,5472,1368],"m|いそがしいですが、おもしろいです。":["N8",6144,10560,2640],"m2|ハノイはどんなまちですか。":["N8",192480,6816,1704],"m|にぎやかなまちです。たべものもおいしいですよ。":["N8",16704,15840,3960],"m2|いいですね。":["N8",199296,3648,912],"m|でも、なつはとてもあついです。":["N8",32544,11712,2928],"f|ナムさん、あたらしいりょうはどうですか。":["L8",617184,10848,2712],"m|きれいですよ。でも、ちょっとちいさいです。":["N8",44256,15744,3936],"f|りょうはきれいですか。":["L8",640320,6240,1560],"m|はい、きれいです。":["N8",60000,7392,1848],"f|りょうはおおきいですか。":["L8",652032,6912,1728],"m|いいえ、ちょっとちいさいです。":["N8",67392,10752,2688],"f|まちはどうですか。":["L8",667872,5952,1488],"m|しずかなまちです。たべものもおいしいですよ。":["N8",78144,16032,4008],"f|どんなまちですか。":["L8",687168,5664,1416],"m|しずかなまちです。":["N8",94176,6336,1584],"f|にぎやかなまちですか。":["L8",698304,6816,1704],"m|いいえ、しずかなまちです。":["N8",100512,9792,2448],"f|いいですね。しごとはどうですか。":["L8",713280,11232,2808],"f|ナムさんのしごとはひまですか。":["L8",724512,9024,2256],"m|いいえ、いそがしいです。":["N8",110304,9024,2256],"f|しごとはおもしろいですか。":["L8",740832,7872,1968],"m|はい、おもしろいです。":["N8",119328,8064,2016],"m|わたしのあたらしいりょうはきれいですが、ちょっとちいさいです。":["N8",127392,19968,4992],"m|しずかなまちです。たべものもおいしいです。":["N8",147360,15264,3816],"m|しごとはいそがしいですが、おもしろいです。":["N8",162624,14016,3504],"f|わかります":["E9",0,3552,888],"f|にほんごがわかりますか。":["E9",92736,7776,1944],"f|あります":["E9",3552,3072,768],"f|きょうはかいぎがあります。":["E9",100512,7200,1800],"f|すき":["E9",6624,2400,600],"f|にほんのりょうりがすきです。":["E9",107712,7488,1872],"f|きらい":["E9",9024,2784,696],"f|「なっとうはきらいですか。」「ちょっとにがてです。」":["E9",115200,15744,3936],"f|じょうず":["E9",11808,2688,672],"f|「にほんご、じょうずですね。」「いいえ、まだまだです。」":["E9",130944,17280,4320],"f|へた":["E9",14496,2688,672],"f|わたしはうたがへたです。":["E9",148224,7392,1848],"f|りょうり":["E9",17184,2688,672],"f|ベトナムりょうりはすきですか。":["E9",155616,7584,1896],"f|のみもの":["E9",19872,3552,888],"f|のみものはなにがいいですか。":["E9",163200,8352,2088],"f|うた":["E9",23424,2592,648],"f|にほんのうたがすきです。":["E9",171552,7104,1776],"f|おんがく":["E9",26016,3264,816],"f|どんなおんがくがすきですか。":["E9",178656,7776,1944],"f|え":["E9",29280,1920,480],"f|えがじょうずですね。":["E9",186432,5664,1416],"f|かんじ":["E9",31200,3264,816],"f|かんじがすこしわかります。":["E9",192096,8160,2040],"f|じかん":["E9",34464,3168,792],"f|きょうはじかんがありません。":["E9",200256,7584,1896],"f|ようじ":["E9",37632,2880,720],"f|すみません、ちょっとようじがあります。":["E9",207840,9312,2328],"f|やくそく":["E9",40512,3744,936],"f|こんばんはともだちとやくそくがあります。":["E9",217152,13248,3312],"f|ごしゅじん":["E9",44256,3264,816],"f|ごしゅじんはおげんきですか。":["E9",230400,7968,1992],"f|おっと":["E9",47520,2880,720],"f|おっとはかいしゃいんです。":["E9",238368,7776,1944],"f|おくさん":["E9",50400,3072,768],"f|おくさんはにほんじんですか。":["E9",246144,8064,2016],"f|つま":["E9",53472,2688,672],"f|つまはりょうりがじょうずです。":["E9",254208,8064,2016],"f|こども":["E9",56160,3168,792],"f|これはこどものかばんです。":["E9",262272,7392,1848],"f|よく":["E9",59328,2592,648],"f|よくわかります。":["E9",269664,4800,1200],"f|だいたい":["E9",61920,3360,840],"f|だいたいわかります。":["E9",274464,5472,1368],"f|たくさん":["E9",65280,3264,816],"f|しごとがたくさんあります。":["E9",279936,7104,1776],"f|すこし":["E9",68544,3264,816],"f|にほんごがすこしわかります。":["E9",287040,7872,1968],"f|ぜんぜん":["E9",71808,3552,888],"f|おさけはぜんぜんのみません。":["E9",294912,8064,2016],"f|はやく":["E9",75360,3072,768],"f|きょうははやくかえります。":["E9",302976,6912,1728],"f|どうして":["E9",78432,3264,816],"f|どうしてきませんでしたか。":["E9",309888,6720,1680],"f|～から":["E9",81696,2496,624],"f|ようじがありますから、はやくかえります。":["E9",316608,9792,2448],"f|ざんねんです":["E9",84192,4512,1128],"f|「あしたはちょっと…。」「そうですか。ざんねんです。」":["E9",326400,17952,4488],"f|だめですか":["E9",88704,4032,1008],"f|にちようびはだめですか。":["E9",344352,7008,1752],"f|にほんごがわかります。":["E9",351360,6240,1560],"f|わたしはおんがくがすきです。":["E9",357600,7872,1968],"f|たなかさんはりょうりがじょうずです。":["E9",365472,8928,2232],"f|「どんなスポーツがすきですか。」「サッカーがすきです。」":["E9",374400,15840,3960],"f|えいごがよくわかります。":["E9",390240,6720,1680],"f|おかねがぜんぜんありません。":["E9",396960,7296,1824],"f|じかんがありませんから、しんぶんをよみません。":["E9",404256,11040,2760],"f|「どうしてきませんでしたか。」「ようじがありましたから。」":["E9",415296,14880,3720],"m2|ナムさん、にちようびにいっしょにカラオケにいきませんか。":["N9",147936,12384,3096],"m|にちようびですか。すみません、にちようびはちょっと…。":["N9",0,18432,4608],"m2|だめですか。":["N9",160320,3456,864],"m|ええ、ともだちとやくそくがありますから。":["N9",18432,13824,3456],"m2|そうですか。ざんねんですね。":["N9",163776,8640,2160],"m2|ナムさんはどんなうたがすきですか。":["N9",172416,8832,2208],"m|にほんのうたがすきです。でも、あまりじょうずじゃありません。":["N9",32256,20832,5208],"m|またこんどおねがいします。":["N9",53088,8352,2088],"f|ナムさん、なっとうがすきですか。":["L9",631008,9888,2472],"m|なっとうですか…。あまりすきじゃありません。":["N9",61440,16608,4152],"f|ナムさんはなっとうがすきですか。":["L9",653280,9504,2376],"m|いいえ、あまりすきじゃありません。":["N9",78048,11136,2784],"f|え、そうですか。わたしはだいすきです！":["L9",672672,14016,3504],"f|さとうさんはなっとうがすきですか。":["L9",686688,9792,2448],"m|はい、だいすきです。":["N9",89184,8256,2064],"f|ナムさんはすしがすきです。にほんのりょうりはだいたいすきです。":["L9",702720,18528,4632],"f|ナムさんはなにがすきですか。":["L9",721248,8736,2184],"m|すしがすきです。":["N9",97440,5568,1392],"m2|ナムさん、こんばんカラオケにいきませんか。":["N9",181248,9696,2424],"m|すみません、こんばんはちょっと…。あしたにほんごのしけんがありますから。":["N9",103008,24480,6120],"f|ナムさんはどうしてカラオケにいきませんか。":["L9",766848,12096,3024],"m|あしたにほんごのしけんがありますから。":["N9",127488,11904,2976],"f|あしたなにがありますか。":["L9",788544,7584,1896],"m|にほんごのしけんがあります。":["N9",139392,8544,2136],"f|わたしはなっとうがだいすきです。":["L9",803232,9600,2400],"f|でも、ナムさんはなっとうがあまりすきじゃありません。すしがすきです。":["L9",812832,20640,5160],"f|ナムさんはあしたしけんがありますから、こんばんカラオケにいきません。":["L9",833472,18336,4584],"f|えきのまえにぎんこうがあります。":["E10",91872,10368,2592],"f|います":["E10",0,3072,768],"f|あそこにたなかさんがいます。":["E10",102240,8928,2232],"f|いろいろ［な］":["E10",3072,3648,912],"f|コンビニにはいろいろなものがあります。":["E10",111168,12000,3000],"f|おとこのひと":["E10",6720,4896,1224],"f|あのおとこのひとはだれですか。":["E10",123168,10560,2640],"f|おんなのひと":["E10",11616,4704,1176],"f|うけつけにおんなのひとがいます。":["E10",133728,11040,2760],"f|いぬ":["E10",16320,2688,672],"f|こうえんにいぬがいます。":["E10",144768,9024,2256],"f|ねこ":["E10",19008,2784,696],"f|ベッドのうえにねこがいます。":["E10",153792,10176,2544],"f|もの":["E10",21792,2976,744],"f|これはにほんのものですか。":["E10",163968,9600,2400],"f|はこ":["E10",24768,2880,720],"f|はこのなかになにがありますか。":["E10",173568,10848,2712],"f|れいぞうこ":["E10",27648,4800,1200],"f|れいぞうこにビールがあります。":["E10",184416,9984,2496],"f|まど":["E10",32448,2592,648],"f|まどのちかくにつくえがあります。":["E10",194400,10464,2616],"f|ビル":["E10",35040,2496,624],"f|あのビルのなかにぎんこうがあります。":["E10",204864,10848,2712],"f|こうえん":["E10",37536,3744,936],"f|えきのちかくにこうえんがあります。":["E10",215712,11328,2832],"f|きっさてん":["E10",41280,4320,1080],"f|あのきっさてんであいましょう。":["E10",227040,8256,2064],"f|ほんや":["E10",45600,3168,792],"f|ほんやはどこにありますか。":["E10",235296,9312,2328],"f|コンビニ":["E10",48768,3552,888],"f|このちかくにコンビニがありますか。":["E10",244608,11424,2856],"f|のりば":["E10",52320,3168,792],"f|タクシーのりばはどこですか。":["E10",256032,9600,2400],"f|うえ":["E10",55488,2400,600],"f|つくえのうえにかぎがあります。":["E10",265632,10368,2592],"f|した":["E10",57888,2880,720],"f|いすのしたにかばんがあります。":["E10",276000,9984,2496],"f|まえ":["E10",60768,2784,696],"f|えきのまえにこうばんがあります。":["E10",285984,10848,2712],"f|うしろ":["E10",63552,3264,816],"f|ドアのうしろにだれがいますか。":["E10",296832,10656,2664],"f|みぎ":["E10",66816,2784,696],"f|ぎんこうはゆうびんきょくのみぎです。":["E10",307488,12768,3192],"f|ひだり":["E10",69600,3072,768],"f|トイレはひだりです。":["E10",320256,7488,1872],"f|なか":["E10",72672,2976,744],"f|かばんのなかになにがありますか。":["E10",327744,10656,2664],"f|そと":["E10",75648,3360,840],"f|そとはさむいですよ。":["E10",338400,7008,1752],"f|となり":["E10",79008,2880,720],"f|ぎんこうのとなりにほんやがあります。":["E10",345408,11904,2976],"f|ちかく":["E10",81888,3264,816],"f|このちかくにえきがありますか。":["E10",357312,10944,2736],"f|あいだ":["E10",85152,3264,816],"f|ぎんこうとほんやのあいだにきっさてんがあります。":["E10",368256,15360,3840],"f|いちばん～":["E10",88416,3456,864],"f|いちばんうえにあります。":["E10",383616,7104,1776],"f|あそこにじどうはんばいきがあります。":["E10",390720,12096,3024],"f|こうえんにこどもがいます。":["E10",402816,9408,2352],"f|たなかさんはかいぎしつにいます。":["E10",412224,10848,2712],"f|「ゆうびんきょくはどこにありますか。」「えきのとなりにあります。」":["E10",423072,22944,5736],"f|つくえのうえにしゃしんがあります。":["E10",446016,10560,2640],"f|はこのなかにてがみやしゃしんがあります。":["E10",456576,13056,3264],"m|すみません。このちかくにゆうびんきょくがありますか。":["N10",0,19296,4824],"f|ええ、あります。あのビルのとなりです。":["L10",578688,12288,3072],"m|どうも。あのう、でんちはありますか。":["N10",19296,15552,3888],"f|はい。あそこのたなのいちばんしたにあります。":["L10",603264,14784,3696],"m|ありがとうございます。":["N10",34848,4896,1224],"m|あれ？かぎがありません…。":["N10",39744,11136,2784],"f|ナムさんはなにがありませんか。":["L10",631392,9504,2376],"m|かぎがありません。":["N10",50880,5568,1392],"f|かばんのなかは？":["L10",645984,5280,1320],"m|…ありません。":["N10",56448,3552,888],"f|かぎはかばんのなかにありましたか。":["L10",654912,9984,2496],"m|いいえ、ありませんでした。":["N10",60000,8736,2184],"f|つくえのうえは？":["L10",672288,5376,1344],"f|つくえのうえにありましたか。":["L10",677664,7968,1992],"m2|ナムさん、かぎはドアのまえにありますよ。":["N10",92064,9696,2424],"f|かぎはどこにありましたか。":["L10",696672,7968,1992],"m|ドアのまえにありました。":["N10",68736,6528,1632],"f|だれがかぎをみましたか。":["L10",710880,7488,1872],"m|たなかさんです。":["N10",75264,4704,1176],"m|あ、ほんとうですね！ありがとうございます。":["N10",79968,12096,3024],"f|ナムさんのかぎはかばんのなかにありませんでした。":["L10",733440,13536,3384],"f|つくえのうえにもありませんでした。":["L10",746976,9216,2304],"f|ドアのまえにありました。":["L10",756192,7488,1872],"f|ひとつ":["E11",0,3360,840],"f|コーヒーをひとつください。":["E11",123936,8064,2016],"f|ふたつ":["E11",3360,3456,864],"f|ビールをふたつおねがいします。":["E11",132000,10656,2664],"f|みっつ":["E11",6816,3648,912],"f|りんごをみっつください。":["E11",142656,7872,1968],"f|いくつ":["E11",10464,3168,792],"f|たまごはいくつありますか。":["E11",150528,8640,2160],"f|ひとり":["E11",13632,2880,720],"f|「なんめいさまですか。」「ひとりです。」":["E11",159168,13728,3432],"f|ふたり":["E11",16512,2880,720],"f|「なんめいさまですか。」「ふたりです。」":["E11",172896,12480,3120],"f|～にん":["E11",19392,2592,648],"f|かぞくはよにんです。":["E11",185376,7296,1824],"f|～だい":["E11",21984,2496,624],"f|くるまがにだいあります。":["E11",192672,8448,2112],"f|～まい":["E11",24480,2496,624],"f|きってをさんまいください。":["E11",201120,8352,2088],"f|～かい":["E11",26976,2400,600],"f|いっしゅうかんににかいにほんごをべんきょうします。":["E11",209472,14112,3528],"f|～じかん":["E11",29376,3648,912],"f|まいにちはちじかんはたらきます。":["E11",223584,13152,3288],"f|～しゅうかん":["E11",33024,3744,936],"f|にしゅうかんやすみます。":["E11",236736,7584,1896],"f|～かげつ":["E11",36768,3648,912],"f|にほんにさんかげついます。":["E11",244320,9024,2256],"f|～ねん":["E11",40416,2592,648],"f|にほんごをいちねんべんきょうしました。":["E11",253344,10560,2640],"f|～ぐらい":["E11",43008,2976,744],"f|えきまでじゅっぷんぐらいかかります。":["E11",263904,10272,2568],"f|かかります":["E11",45984,4320,1080],"f|ハノイからとうきょうまでひこうきでろくじかんぐらいかかります。":["E11",274176,20064,5016],"f|どのくらい":["E11",50304,4032,1008],"f|かいしゃまでどのくらいかかりますか。":["E11",294240,10848,2712],"f|ぜんぶで":["E11",54336,3456,864],"f|ぜんぶでいくらですか。":["E11",305088,7776,1944],"f|～だけ":["E11",57792,3264,816],"f|やすみはにちようびだけです。":["E11",312864,9792,2448],"f|みんな":["E11",61056,3168,792],"f|みんなげんきです。":["E11",322656,6528,1632],"f|きょうだい":["E11",64224,2880,720],"f|きょうだいがいますか。":["E11",329184,6144,1536],"f|あに":["E11",67104,2208,552],"f|あにがひとりいます。":["E11",335328,6048,1512],"f|あね":["E11",69312,2304,576],"f|あねはハノイにいます。":["E11",341376,7392,1848],"f|おとうと":["E11",71616,3456,864],"f|おとうとはがくせいです。":["E11",348768,7872,1968],"f|いもうと":["E11",75072,3552,888],"f|いもうとがふたりいます。":["E11",356640,7680,1920],"f|がいこく":["E11",78624,4128,1032],"f|らいねんがいこくへいきます。":["E11",364320,9888,2472],"f|きって":["E11",82752,3168,792],"f|ゆうびんきょくできってをかいます。":["E11",374208,10560,2640],"f|ふうとう":["E11",85920,4608,1152],"f|ふうとうをいちまいください。":["E11",384768,8928,2232],"f|こうくうびん":["E11",90528,4896,1224],"f|こうくうびんでおねがいします。":["E11",393696,9120,2280],"f|ふなびん":["E11",95424,3744,936],"f|ふなびんでいくらですか。":["E11",402816,8448,2112],"f|かしこまりました":["E11",99168,5376,1344],"f|「これ、おねがいします。」「かしこまりました。」":["E11",411264,15360,3840],"f|てんき":["E11",104544,2976,744],"f|おでかけですか":["E11",107520,5376,1344],"f|「おでかけですか。」「ええ、ちょっとゆうびんきょくまで。」":["E11",426624,17088,4272],"f|いってきます／いってらっしゃい":["E11",112896,11040,2760],"f|「いってきます。」「いってらっしゃい。」":["E11",443712,12480,3120],"f|りんごをよっつかいました。":["E11",456192,7872,1968],"f|かいしゃにがいこくじんがふたりいます。":["E11",464064,11616,2904],"f|「たまごはいくつありますか。」「むっつあります。」":["E11",475680,17952,4488],"f|「かいしゃまでどのくらいかかりますか。」「さんじゅっぷんぐらいかかります。」":["E11",493632,23616,5904],"m|これ、ベトナムまでおねがいします。":["N11",0,11136,2784],"f|こうくうびんですか、ふなびんですか。":["L11",576384,10464,2616],"m|こうくうびんはいくらですか。":["N11",11136,9696,2424],"f|にせんごひゃくえんです。":["L11",594336,6912,1728],"m|ふなびんは？":["N11",20832,3936,984],"f|はっぴゃくえんです。":["L11",604992,5472,1368],"m|どのくらいかかりますか。":["N11",24768,6336,1584],"f|こうくうびんでいっしゅうかん、ふなびんでにかげつぐらいです。":["L11",616704,16320,4080],"m|じゃ、こうくうびんでおねがいします。":["N11",31104,12096,3024],"f|らいしゅうはナムさんのおかあさんのたんじょうびです。":["L11",641184,13344,3336],"f|らいしゅうはだれのたんじょうびですか。":["L11",654528,9600,2400],"m|ナムさんのおかあさんのたんじょうびです。":["N11",43200,10944,2736],"f|ナムさんはゆうびんきょくへいきました。にもつをベトナムへおくります。":["L11",673056,19680,4920],"f|ナムさんはどこへいきましたか。":["L11",692736,9024,2256],"m|ゆうびんきょくへいきました。":["N11",54144,7296,1824],"m|こうくうびんでおねがいします。なんにちぐらいかかりますか。":["N11",61440,21120,5280],"f|いっしゅうかんぐらいです。":["L11",722784,6624,1656],"f|こうくうびんでどのくらいかかりますか。":["L11",729408,10656,2664],"m|いっしゅうかんぐらいかかります。":["N11",82560,8352,2088],"m|そうですか。じゃ、きってもごまいください。":["N11",90912,13440,3360],"f|ナムさんはきってをなんまいかいましたか。":["L11",760224,11712,2928],"m|ごまいかいました。":["N11",104352,5280,1320],"f|ぜんぶでさんぜんごひゃくえんです。":["L11",776736,9984,2496],"m|さんぜんごひゃくえんです。":["N11",109632,7584,1896],"m|らいしゅうはははのたんじょうびです。":["N11",117216,10464,2616],"m|ゆうびんきょくでにもつをこうくうびんでおくりました。":["N11",127680,15168,3792],"m|いっしゅうかんぐらいかかります。ぜんぶでさんぜんごひゃくえんです。":["N11",142848,23136,5784],"f|かんたん":["E12",0,3360,840],"f|このりょうりはかんたんです。":["E12",107520,8256,2064],"f|ちかい":["E12",3360,2976,744],"f|かいしゃはえきからちかいです。":["E12",115776,9504,2376],"f|とおい":["E12",6336,2784,696],"f|うちはかいしゃからとおいです。":["E12",125280,9504,2376],"f|はやい":["E12",9120,2880,720],"f|しんかんせんはバスよりはやいです。":["E12",134784,10944,2736],"f|おそい":["E12",12000,2880,720],"f|このバスはおそいですね。":["E12",145728,7488,1872],"f|おおい":["E12",14880,3168,792],"f|とうきょうはひとがおおいです。":["E12",153216,9600,2400],"f|すくない":["E12",18048,3840,960],"f|このまちはひとがすくないです。":["E12",162816,9600,2400],"f|あたたかい":["E12",21888,3840,960],"f|きょうはあたたかいですね。":["E12",172416,7584,1896],"f|すずしい":["E12",25728,4320,1080],"f|にほんのあきはすずしいです。":["E12",180000,8640,2160],"f|あまい":["E12",30048,2976,744],"f|このケーキはあまいです。":["E12",188640,7392,1848],"f|からい":["E12",33024,2976,744],"f|ベトナムりょうりはからいですか。":["E12",196032,9120,2280],"f|おもい":["E12",36000,2880,720],"f|このにもつはおもいです。":["E12",205152,7776,1944],"f|かるい":["E12",38880,2976,744],"f|このパソコンはかるいです。":["E12",212928,8256,2064],"f|きせつ":["E12",41856,3456,864],"f|どのきせつがいちばんすきですか。":["E12",221184,9504,2376],"f|はる":["E12",45312,2784,696],"f|はるはさくらがきれいです。":["E12",230688,7968,1992],"f|なつ":["E12",48096,2976,744],"f|ハノイのなつはとうきょうのなつよりあついです。":["E12",238656,13536,3384],"f|あき":["E12",51072,2688,672],"f|あきとふゆとどちらがすきですか。":["E12",252192,9792,2448],"f|ふゆ":["E12",53760,2784,696],"f|ふゆのほうがすきです。":["E12",261984,6912,1728],"f|あめ":["E12",56544,2688,672],"f|きのうはあめでした。":["E12",268896,6432,1608],"f|ゆき":["E12",59232,2784,696],"f|ほっかいどうはゆきがおおいです。":["E12",275328,9600,2400],"f|くうこう":["E12",62016,4512,1128],"f|くうこうまでいちじかんかかります。":["E12",284928,9984,2496],"f|うみ":["E12",66528,2400,600],"f|うみはきれいでしたか。":["E12",294912,7008,1752],"f|せかい":["E12",68928,3456,864],"f|せかいでいちばんたかいやまはなんですか。":["E12",301920,12384,3096],"f|パーティー":["E12",72384,3744,936],"f|パーティーはたのしかったです。":["E12",314304,8064,2016],"f|しけん":["E12",76128,3552,888],"f|しけんはむずかしかったですか。":["E12",322368,9216,2304],"f|すきやき":["E12",79680,4128,1032],"f|すきやきはとてもおいしかったです。":["E12",331584,9696,2424],"f|コーヒーとこうちゃとどちらがいいですか。":["E12",341280,12288,3072],"f|どちらも":["E12",83808,3552,888],"f|どちらもすきです。":["E12",353568,5376,1344],"f|ずっと":["E12",87360,3456,864],"f|とうきょうはハノイよりずっとさむいです。":["E12",358944,12000,3000],"f|はじめて":["E12",90816,3744,936],"f|はじめてふじさんをみました。":["E12",370944,8640,2160],"f|ただいま":["E12",94560,3456,864],"f|「ただいま。」「おかえりなさい。」":["E12",379584,9600,2400],"f|すごいですね":["E12",98016,5184,1296],"f|「しけんはひゃくてんでした。」「すごいですね。」":["E12",389184,15552,3888],"f|つかれました":["E12",103200,4320,1080],"f|きょうはつかれました。":["E12",404736,6336,1584],"f|しけんはかんたんじゃありませんでした。":["E12",411072,9984,2496],"f|てんきはよくなかったです。":["E12",421056,7776,1944],"f|「コーヒーとこうちゃとどちらがすきですか。」「コーヒーのほうがすきです。」":["E12",428832,24096,6024],"f|「にほんりょうりでなにがいちばんおいしいですか。」「すしがいちばんおいしいです。」":["E12",452928,26496,6624],"m2|ナムさん、きょうとはどうでしたか。":["N12",160896,7680,1920],"m|とてもたのしかったです。おてらがきれいでした。":["N12",0,16128,4032],"m2|てんきはよかったですか。":["N12",168576,6048,1512],"m|ええ。でも、さむかったです。ハノイよりずっとさむかったです。":["N12",16128,25248,6312],"m2|きょうととおおさかとどちらがよかったですか。":["N12",174624,10944,2736],"m|きょうとのほうがよかったです。":["N12",41376,8256,2064],"m2|なにがいちばんおいしかったですか。":["N12",185568,7584,1896],"m|ゆどうふがいちばんおいしかったです。":["N12",49632,12192,3048],"f|ナムさん、ほっかいどうはどうでしたか。":["L12",663072,10752,2688],"m|すごくさむかったです！でも、たのしかったです。":["N12",61824,16512,4128],"f|ほっかいどうはどうでしたか。":["L12",688320,8064,2016],"m|すごくさむかったです。":["N12",78336,8352,2088],"f|たのしかったですか。":["L12",703200,5280,1320],"m|はい、たのしかったです。":["N12",86688,7008,1752],"f|とうきょうとどちらがさむかったですか。":["L12",715584,10272,2568],"m|ほっかいどうのほうがずっとさむかったです。":["N12",93696,13632,3408],"f|ほっかいどうととうきょうとどちらがさむかったですか。":["L12",736416,14112,3528],"m|ほっかいどうのほうがさむかったです。":["N12",107328,10944,2736],"f|なにがいちばんおいしかったですか。":["L12",759552,8640,2160],"m|カニです！すしよりおいしかったです。":["N12",118272,13536,3384],"m|カニがいちばんおいしかったです。":["N12",131808,9888,2472],"f|すしとカニとどちらがおいしかったですか。":["L12",786816,12576,3144],"m|カニのほうがおいしかったです。":["N12",141696,9120,2280],"f|てんきはあまりよくなかったです。まいにちゆきでした。":["L12",807168,15840,3960],"f|てんきはよかったですか。":["L12",823008,6528,1632],"m|いいえ、あまりよくなかったです。":["N12",150816,10080,2520],"f|ほっかいどうはとうきょうよりずっとさむいです。":["L12",839520,12480,3120],"f|ほっかいどうのカニはとてもおいしいです。":["L12",852000,11040,2760],"f|ふゆはゆきがおおいです。":["L12",863040,8256,2064],"f|ほしい":["E13",0,3264,816],"f|あたらしいくるまがほしいです。":["E13",108192,8448,2112],"f|あそびます":["E13",3264,4224,1056],"f|にちようびはともだちとあそびます。":["E13",116640,10272,2568],"f|およぎます":["E13",7488,4512,1128],"f|うみでおよぎたいです。":["E13",126912,6048,1512],"f|むかえます":["E13",12000,4608,1152],"f|くうこうへともだちをむかえにいきます。":["E13",132960,11328,2832],"f|けっこんします":["E13",16608,5280,1320],"f|らいねんけっこんします。":["E13",144288,6720,1680],"f|かいものします":["E13",21888,5280,1320],"f|デパートへかいものにいきます。":["E13",151008,9024,2256],"f|しょくじします":["E13",27168,5472,1368],"f|いっしょにしょくじしませんか。":["E13",160032,8352,2088],"f|さんぽします":["E13",32640,5184,1296],"f|こうえんをさんぽします。":["E13",168384,7584,1896],"f|さびしい":["E13",37824,3936,984],"f|かぞくにあいたいです。さびしいです。":["E13",175968,12288,3072],"f|ひろい":["E13",41760,2880,720],"f|このへやはひろいですね。":["E13",188256,7872,1968],"f|せまい":["E13",44640,3072,768],"f|にほんのアパートはせまいです。":["E13",196128,8736,2184],"f|プール":["E13",47712,2880,720],"f|しゅうまつ、プールへおよぎにいきます。":["E13",204864,11328,2832],"f|かわ":["E13",50592,2688,672],"f|かわへさかなをつりにいきます。":["E13",216192,9696,2424],"f|つり":["E13",53280,2592,648],"f|しゅみはつりです。":["E13",225888,6048,1512],"f|しゅうまつ":["E13",55872,4032,1008],"f|しゅうまつはなにをしますか。":["E13",231936,8064,2016],"f|～ごろ":["E13",59904,2784,696],"f|しちじごろかえります。":["E13",240000,6624,1656],"f|なにか":["E13",62688,3168,792],"f|なにかのみたいです。":["E13",246624,5856,1464],"f|どこか":["E13",65856,3168,792],"f|しゅうまつどこかいきましたか。":["E13",252480,9024,2256],"f|のどがかわきました":["E13",69024,6336,1584],"f|のどがかわきましたね。なにかのみませんか。":["E13",261504,17088,4272],"f|おなかがすきました":["E13",75360,5856,1464],"f|おなかがすきました。ひるごはんをたべにいきましょう。":["E13",278592,18336,4584],"f|そうしましょう":["E13",81216,4512,1128],"f|「えきのまえであいましょうか。」「ええ、そうしましょう。」":["E13",296928,15936,3984],"f|ごちゅうもんは":["E13",85728,4896,1224],"f|「ごちゅうもんは？」「ぎゅうどんをください。」":["E13",312864,14496,3624],"f|ていしょく":["E13",90624,3744,936],"f|てんぷらていしょくをふたつください。":["E13",327360,9120,2280],"f|しょうしょうおまちください":["E13",94368,6432,1608],"f|かしこまりました。しょうしょうおまちください。":["E13",336480,13344,3336],"f|べつべつに":["E13",100800,4032,1008],"f|すみません、べつべつにおねがいします。":["E13",349824,10656,2664],"f|かいぎ":["E13",104832,3360,840],"f|かいぎはなんじからですか。":["E13",360480,8352,2088],"f|おきなわへいきたいです。":["E13",368832,6432,1608],"f|なにをたべたいですか。":["E13",375264,6240,1560],"f|ふゆやすみはどこか［へ］いきましたか。":["E13",381504,10368,2592],"f|ごちゅうもんは？":["E13",391872,3936,984],"m2|おなかがすきましたね。なにかたべにいきませんか。":["N13",93024,13344,3336],"m|ええ、そうしましょう。わたしはぎゅうどんがたべたいです。":["N13",0,19008,4752],"f|いらっしゃいませ。ごちゅうもんは？":["L13",500832,8544,2136],"m|ぎゅうどんをください。":["N13",19008,5472,1368],"m2|わたしはてんぷらていしょくをおねがいします。":["N13",106368,10080,2520],"m2|すみません、べつべつにおねがいします。":["N13",116448,9984,2496],"f|あー、おなかがすきましたね。":["L13",535296,10464,2616],"m|ええ。なにかたべにいきませんか。":["N13",24480,11232,2808],"f|いいですね。ナムさん、なにがたべたいですか。":["L13",556224,13632,3408],"m|ラーメンがたべたいです。":["N13",35712,7008,1752],"f|ナムさん、なにがたべたいですか。":["L13",575904,9312,2328],"f|すしがたべたいですか。":["L13",585216,6624,1656],"m|いいえ、ラーメンがたべたいです。":["N13",42720,10656,2664],"f|じゃ、えきのまえのラーメンやへいきましょう。":["L13",600864,10656,2664],"f|どこへたべにいきますか。":["L13",611520,6912,1728],"m|えきのまえのラーメンやへいきます。":["N13",53376,11136,2784],"f2|いらっしゃいませ。ごちゅうもんは？":["N13",126432,9696,2424],"m|とんこつラーメンをください。":["N13",64512,7680,1920],"f|ナムさん、なにをたのみますか。":["L13",641568,9216,2304],"m|とんこつラーメンをたのみます。":["N13",72192,9408,2352],"f|わたしもそれをおねがいします。":["L13",658176,8544,2136],"f|さとうさんもとんこつラーメンをたのみましたか。":["L13",666720,12192,3048],"m|はい、さとうさんもたのみました。":["N13",81600,11424,2856],"f2|しょうしょうおまちください。":["N13",136128,6240,1560],"f|きのう、ナムさんとえきのまえのラーメンやへたべにいきました。":["L13",694080,16224,4056],"f|ナムさんはとんこつラーメンをたべました。わたしもたべました。":["L13",710304,16800,4200],"f|つけます":["E14",0,3840,960],"f|あついですね。エアコンをつけましょうか。":["E14",110016,12672,3168],"f|けします":["E14",3840,4416,1104],"f|でんきをけしてください。":["E14",122688,6720,1680],"f|あけます":["E14",8256,4128,1032],"f|まどをあけましょうか。":["E14",129408,5952,1488],"f|しめます":["E14",12384,4512,1128],"f|ドアをしめてください。":["E14",135360,6048,1512],"f|いそぎます":["E14",16896,4704,1176],"f|いそいでください。じかんがありません。":["E14",141408,15552,3888],"f|まちます":["E14",21600,4416,1104],"f|ちょっとまってください。":["E14",156960,5568,1392],"f|もちます":["E14",26016,4320,1080],"f|にもつをもちましょうか。":["E14",162528,6720,1680],"f|すみません、しおをとってください。":["E14",169248,9696,2424],"f|てつだいます":["E14",30336,4704,1176],"f|ちょっとてつだってください。":["E14",178944,7584,1896],"f|よびます":["E14",35040,4224,1056],"f|タクシーをよびましょうか。":["E14",186528,6816,1704],"f|はなします":["E14",39264,4896,1224],"f|もうすこしゆっくりはなしてください。":["E14",193344,9408,2352],"f|つかいます":["E14",44160,4416,1104],"f|このきかいのつかいかたをおしえてください。":["E14",202752,11328,2832],"f|とめます":["E14",48576,4128,1032],"f|すみません、ここでとめてください。":["E14",214080,10080,2520],"f|まがります":["E14",52704,4512,1128],"f|つぎのしんごうをみぎへまがってください。":["E14",224160,11616,2904],"f|ふります":["E14",57216,4032,1008],"f|あめがふっています。":["E14",235776,5856,1464],"f|コピーします":["E14",61248,5088,1272],"f|このしりょうをじゅうまいコピーしてください。":["E14",241632,11424,2856],"f|みせます":["E14",66336,4032,1008],"f|パスポートをみせてください。":["E14",253056,7392,1848],"f|まっすぐ":["E14",70368,3840,960],"f|このみちをまっすぐいってください。":["E14",260448,9408,2352],"f|ゆっくり":["E14",74208,3456,864],"f|どうぞゆっくりしてください。":["E14",269856,7488,1872],"f|すぐ":["E14",77664,2880,720],"f|すぐいきます。":["E14",277344,5280,1320],"f|あとで":["E14",80544,2784,696],"f|あとででんわします。":["E14",282624,6144,1536],"f|もうすこし":["E14",83328,4128,1032],"f|もうすこしまってください。":["E14",288768,6720,1680],"f|さあ":["E14",87456,2688,672],"f|さあ、いきましょう。":["E14",295488,5376,1344],"f|これでおねがいします":["E14",90144,6528,1632],"f|「さんぜんごひゃくえんです。」「じゃ、これでおねがいします。」":["E14",300864,16320,4080],"f|おつり":["E14",96672,3072,768],"f|はい、おつりです。":["E14",317184,5952,1488],"f|しお":["E14",99744,3072,768],"f|しおをすこしいれてください。":["E14",323136,7680,1920],"f|さとう":["E14",102816,3552,888],"f|コーヒーにさとうをいれますか。":["E14",330816,8928,2232],"f|よみかた":["E14",106368,3648,912],"f|このかんじのよみかたをおしえてください。":["E14",339744,11136,2784],"f|かきます→かいて／のみます→のんで／たべます→たべて":["E14",350880,37344,9336],"f|すみませんが、このかんじのよみかたをおしえてください。":["E14",388224,15456,3864],"f|どうぞたくさんたべてください。":["E14",403680,8832,2208],"f|たなかさんはいまでんわをかけています。":["E14",412512,10752,2688],"f|「にもつをもちましょうか。」「すみません。おねがいします。」":["E14",423264,18912,4728],"m|えきまでおねがいします。":["N14",0,7584,1896],"m2|はい。":["N14",118368,2016,504],"m|すみません。あのしんごうをみぎへまがってください。":["N14",7584,17088,4272],"m2|みぎですね。":["N14",120384,3936,984],"m|ええ。それから、まっすぐいってください。…あ、ここでとめてください。":["N14",24672,30720,7680],"m2|せんごひゃくえんです。":["N14",124320,5568,1392],"m|これでおねがいします。":["N14",55392,6624,1656],"m2|ごひゃくえんのおつりです。ありがとうございました。":["N14",129888,10944,2736],"f|いま、そとはあめがふっています。":["L14",629184,10080,2520],"f|そとはあめがふっていますか。":["L14",639264,8832,2208],"m|はい、ふっています。":["N14",62016,7968,1992],"f|あ、あめ…。かさがありません…。":["L14",654528,11136,2784],"f|さとうさんはかさがありますか。":["L14",665664,9120,2280],"m|いいえ、ありません。":["N14",69984,5760,1440],"m|かさ、かしましょうか。にほんありますから。":["N14",75744,15072,3768],"f|ナムさんはさとうさんになにをかしますか。":["L14",692736,12288,3072],"m|かさをかします。":["N14",90816,5376,1344],"f|ナムさんはかさがなんぼんありますか。":["L14",710112,10848,2712],"m|にほんあります。":["N14",96192,5856,1464],"f|え、いいですか。ありがとう！たすかります。":["L14",725664,14208,3552],"f|たなかさんはいまかいぎしつででんわをかけています。":["L14",739872,15552,3888],"f|たなかさんはいまなにをしていますか。":["L14",755424,11424,2856],"m|でんわをかけています。":["N14",102048,7296,1824],"f|どこででんわをかけていますか。":["L14",772800,8352,2088],"m|かいぎしつでかけています。":["N14",109344,9024,2256],"f|きのう、あめがふりました。":["L14",788256,8832,2208],"f|わたしはかさがありませんでした。":["L14",797088,9600,2400],"f|ナムさんがかさをかしました。ほんとうにたすかりました。":["L14",806688,16032,4008],"f|ここににもつをおいてもいいですか。":["E15",85728,16032,4008],"f|つくります":["E15",0,4224,1056],"f|このかいしゃはくるまをつくっています。":["E15",101760,14016,3504],"f|うります":["E15",4224,3744,936],"f|あのみせできってをうっていますか。":["E15",115776,16800,4200],"f|しります":["E15",7968,3936,984],"f|「たなかさんのでんわばんごうをしっていますか。」「いいえ、しりません。」":["E15",132576,28416,7104],"f|すみます":["E15",11904,4032,1008],"f|ハノイにすんでいます。":["E15",160992,8256,2064],"f|けんきゅうします":["E15",15936,5280,1320],"f|だいがくでけいざいをけんきゅうしています。":["E15",169248,14400,3600],"f|つとめます":["E15",21216,4128,1032],"f|ガスがいしゃにつとめています。":["E15",183648,9600,2400],"f|しりょう":["E15",25344,3360,840],"f|このしりょうをもらってもいいですか。":["E15",193248,10080,2520],"f|カタログ":["E15",28704,3648,912],"f|カタログをみせてください。":["E15",203328,7104,1776],"f|じこくひょう":["E15",32352,4512,1128],"f|えきでじこくひょうをもらいました。":["E15",210432,11136,2784],"f|せいひん":["E15",36864,3840,960],"f|これはかいしゃのあたらしいせいひんです。":["E15",221568,12864,3216],"f|ふく":["E15",40704,3072,768],"f|このふくはどこでうっていますか。":["E15",234432,11520,2880],"f|はいしゃ":["E15",43776,3264,816],"f|ごごはいしゃへいきます。":["E15",245952,7584,1896],"f|どくしん":["E15",47040,3744,936],"f|「けっこんしていますか。」「いいえ、どくしんです。」":["E15",253536,19008,4752],"f|とくに":["E15",50784,3072,768],"f|にほんりょうり、とくにすしがすきです。":["E15",272544,16704,4176],"f|おもいだします":["E15",53856,5088,1272],"f|かぞくをよくおもいだします。":["E15",289248,10176,2544],"f|いらっしゃいます":["E15",58944,4800,1200],"f|ごかぞくはどちらにいらっしゃいますか。":["E15",299424,11712,2928],"f|こうこう":["E15",63744,3552,888],"f|こうこうはえきのちかくにあります。":["E15",311136,11616,2904],"f|～てもいいですか":["E15",67296,6048,1512],"f|しゃしんをとってもいいですか。":["E15",322752,8928,2232],"f|～てはいけません":["E15",73344,5952,1488],"f|ここでたばこをすってはいけません。":["E15",331680,11520,2880],"f|～ています":["E15",79296,3648,912],"f|たなかさんはけっこんしています。":["E15",343200,9888,2472],"f|どうぞ":["E15",82944,2784,696],"f|「すわってもいいですか。」「ええ、どうぞ。」":["E15",353088,16128,4032],"f|あねはけっこんしています。":["E15",369216,8352,2088],"f|あねはぎんこうではたらいています。":["E15",377568,11808,2952],"f|「たなかさんのじゅうしょをしっていますか。」「いいえ、しりません。」":["E15",389376,23904,5976],"m2|ナムさん、ごかぞくはどちらにすんでいますか。":["N15",214080,11040,2760],"m|ハノイにすんでいます。":["N15",0,7584,1896],"m2|ごきょうだいは？":["N15",225120,3840,960],"m|あねがひとりいます。あねはけっこんしています。ぎんこうではたらいています。":["N15",7584,33600,8400],"m2|そうですか。ナムさんは？":["N15",228960,6912,1728],"m|わたしはどくしんです。":["N15",41184,7680,1920],"m2|ごかぞくのしゃしんをみてもいいですか。":["N15",235872,9120,2280],"m|ええ、どうぞ。":["N15",48864,4704,1176],"f|ナムさん、これ、ごかぞくのしゃしんですか。みてもいいですか。":["L15",544800,17856,4464],"f|さとうさんはなにをみますか。":["L15",562656,9216,2304],"m|ナムさんのかぞくのしゃしんをみます。":["N15",53568,13440,3360],"m|ええ、どうぞ。かぞくはハノイにすんでいます。":["N15",67008,20256,5064],"f|ナムさんのかぞくはどこにすんでいますか。":["L15",594720,12000,3000],"f|このひとはおねえさんですか。なにをしていますか。":["L15",606720,14976,3744],"m|ええ、あねです。ぎんこうではたらいています。もうけっこんしています。":["N15",87264,30816,7704],"f|おねえさんはどこではたらいていますか。":["L15",641568,10464,2616],"m|ぎんこうではたらいています。":["N15",118080,8832,2208],"f|おねえさんはけっこんしていますか。":["L15",658848,9216,2304],"m|はい、けっこんしています。":["N15",126912,8928,2232],"f|ナムさんは？":["L15",674880,4128,1032],"m|わたしはまだどくしんです。いいひとをしっていますか。":["N15",135840,23232,5808],"f|ナムさんはけっこんしていますか。":["L15",693888,8544,2136],"m|いいえ、まだどくしんです。":["N15",159072,9792,2448],"f|うーん…、しりません！":["L15",710208,9600,2400],"m|わたしのかぞくはハノイにすんでいます。":["N15",168864,13152,3288],"m|あねはぎんこうではたらいています。もうけっこんしています。":["N15",182016,23136,5784],"m|わたしはまだどくしんです。":["N15",205152,8928,2232],"f|のります":["E16",0,3360,840],"f|えきででんしゃにのります。":["E16",93024,7584,1896],"f|おります":["E16",3360,3264,816],"f|つぎのえきでおります。":["E16",100608,7104,1776],"f|のりかえます":["E16",6624,4512,1128],"f|とうきょうでしんかんせんにのりかえてください。":["E16",107712,12384,3096],"f|あびます":["E16",11136,3456,864],"f|あさおきて、シャワーをあびます。":["E16",120096,8928,2232],"f|いれます":["E16",14592,3456,864],"f|カードをいれて、ばんごうをおします。":["E16",129024,9600,2400],"f|だします":["E16",18048,3648,912],"f|レポートをだしてから、かえります。":["E16",138624,9312,2328],"f|おろします":["E16",21696,4128,1032],"f|ぎんこうでおかねをおろします。":["E16",147936,8928,2232],"f|おします":["E16",25824,3744,936],"f|このボタンをおしてください。":["E16",156864,7776,1944],"f|はじめます":["E16",29568,4416,1104],"f|じゃ、かいぎをはじめましょう。":["E16",164640,8352,2088],"f|けんがくします":["E16",33984,4704,1176],"f|こうじょうをけんがくしました。":["E16",172992,8160,2040],"f|わかい":["E16",38688,3072,768],"f|たなかさんはわかくて、げんきです。":["E16",181152,9696,2424],"f|ながい":["E16",41760,3264,816],"f|このえいがはながくて、つまらないです。":["E16",190848,12384,3096],"f|みじかい":["E16",45024,3648,912],"f|なつやすみはみじかいです。":["E16",203232,8352,2088],"f|あかるい":["E16",48672,3360,840],"f|このへやはあかるくて、ひろいです。":["E16",211584,11424,2856],"f|くらい":["E16",52032,2592,648],"f|そとはもうくらいです。":["E16",223008,7872,1968],"f|せがたかい":["E16",54624,4128,1032],"f|おとうとはせがたかいです。":["E16",230880,8544,2136],"f|あたまがいい":["E16",58752,4320,1080],"f|いもうとはあたまがいいです。":["E16",239424,8832,2208],"f|からだ":["E16",63072,2880,720],"f|まいあさはしります。からだにいいですから。":["E16",248256,15648,3912],"f|かお":["E16",65952,2976,744],"f|かおをあらって、はをみがきます。":["E16",263904,10272,2568],"f|め":["E16",68928,2112,528],"f|ねこはめがおおきいです。":["E16",274176,8160,2040],"f|おなか":["E16",71040,3264,816],"f|おなかがいたいです。":["E16",282336,6720,1680],"f|あし":["E16",74304,2784,696],"f|たくさんあるきましたから、あしがいたいです。":["E16",289056,11712,2928],"f|サービス":["E16",77088,3648,912],"f|このホテルはサービスがいいです。":["E16",300768,9696,2424],"f|どうやって":["E16",80736,4416,1104],"f|くうこうまでどうやっていきますか。":["E16",310464,10368,2592],"f|どの～":["E16",85152,2784,696],"f|どのひとがたなかさんですか。":["E16",320832,8640,2160],"f|～て、～":["E16",87936,2208,552],"f|あさごはんをたべて、かいしゃへいきます。":["E16",329472,10464,2616],"f|～てから":["E16",90144,2880,720],"f|しごとがおわってから、のみにいきます。":["E16",339936,10656,2664],"f|あさジョギングをして、シャワーをあびて、かいしゃへいきます。":["E16",350592,16224,4056],"f|このへやはひろくて、あかるいです。":["E16",366816,11616,2904],"f|たなかさんはかいしゃいんで、どくしんです。":["E16",378432,12768,3192],"f|しごとがおわってから、およぎにいきます。":["E16",391200,10848,2712],"f|たなかさんはせがたかいです。":["E16",402048,8928,2232],"f|おおさかはたべものがおいしいです。":["E16",410976,10080,2520],"f|「かいしゃまでどうやっていきますか。」「えきからバスにのって、かいしゃのまえでおります。」":["E16",421056,26112,6528],"m|すみません、ちょっとつかいかたをおしえてください。":["N16",0,17760,4440],"f|おひきだしですか。":["L16",600576,5376,1344],"m|ええ、そうです。":["N16",17760,5184,1296],"f|まずここにカードをいれて、あんしょうばんごうをおしてください。":["L16",611232,16320,4080],"m|はい。おしました。":["N16",22944,5472,1368],"f|それから、きんがくをにゅうりょくして、このボタンをおしてください。":["L16",632736,16992,4248],"m|わかりました。どうもありがとうございました。":["N16",28416,14592,3648],"f|ナムさんはまいあさろくじにおきて、ジョギングをして、シャワーをあびます。":["L16",660480,20352,5088],"f|ナムさんはおきて、なにをしますか。":["L16",680832,10944,2736],"m|ジョギングをします。":["N16",43008,6048,1512],"f|ジョギングをしてから、なにをしますか。":["L16",697152,10464,2616],"m|シャワーをあびます。":["N16",49056,7104,1776],"f|ナムさん、かいしゃまでどうやってきますか。":["L16",712896,11232,2808],"m|しんじゅくででんしゃをおりて、バスにのります。":["N16",56160,16800,4200],"f|ナムさんはどこででんしゃをおりますか。":["L16",735648,10272,2568],"m|しんじゅくでおります。":["N16",72960,7296,1824],"f|でんしゃをおりて、なににのりますか。":["L16",751872,10464,2616],"m|バスにのります。":["N16",80256,5376,1344],"f|えっ、バス？しんじゅくからあるいてじゅっぷんですよ。":["L16",767136,15456,3864],"f|しんじゅくからかいしゃまであるいてなんぷんですか。":["L16",782592,13152,3288],"m|じゅっぷんです。":["N16",85632,4608,1152],"m|ほんとうですか！":["N16",90240,4608,1152],"f|つぎのひから、ナムさんはしんじゅくからあるいてかいしゃへいきます。":["L16",804192,17952,4488],"f|つぎのひから、ナムさんはバスにのりますか。":["L16",822144,12480,3120],"m|いいえ、あるいていきます。":["N16",94848,9024,2256],"f|きのう、ナムさんはろくじにおきて、ジョギングをして、シャワーをあびました。":["L16",842208,19968,4992],"f|しんじゅくででんしゃをおりて、かいしゃまであるきました。":["L16",862176,14016,3504],"f|おぼえます":["E17",0,4032,1008],"f|まいにちかんじをいつつおぼえます。":["E17",97440,9984,2496],"f|わすれます":["E17",4032,4128,1032],"f|しゅくだいをわすれないでください。":["E17",107424,8448,2112],"f|なくします":["E17",8160,4416,1104],"f|さいふをなくしました。":["E17",115872,6432,1608],"f|はらいます":["E17",12576,4128,1032],"f|カードではらってもいいですか。":["E17",122304,7680,1920],"f|かえします":["E17",16704,4320,1080],"f|きんようびまでにほんをかえさなければなりません。":["E17",129984,12576,3144],"f|でかけます":["E17",21024,4416,1104],"f|きょうはでかけません。うちでやすみます。":["E17",142560,14016,3504],"f|ぬぎます":["E17",25440,3936,984],"f|ここでくつをぬいでください。":["E17",156576,7680,1920],"f|しんぱいします":["E17",29376,5376,1344],"f|だいじょうぶです。しんぱいしないでください。":["E17",164256,16032,4008],"f|ざんぎょうします":["E17",34752,5088,1272],"f|こんばんはざんぎょうしなければなりません。":["E17",180288,15936,3984],"f|しゅっちょうします":["E17",39840,5472,1368],"f|らいしゅうおおさかへしゅっちょうします。":["E17",196224,9216,2304],"f|くすり":["E17",45312,3072,768],"f|このくすりをいちにちさんかいのんでください。":["E17",205440,12576,3144],"f|おふろ":["E17",48384,2880,720],"f|こんばんはおふろにはいらないでください。":["E17",218016,15072,3768],"f|たいせつ":["E17",51264,3744,936],"f|これはたいせつなしりょうです。":["E17",233088,8448,2112],"f|だいじょうぶ":["E17",55008,3840,960],"f|「だいじょうぶですか。」「はい、だいじょうぶです。」":["E17",241536,16608,4152],"f|あぶない":["E17",58848,3264,816],"f|あぶないですから、はいらないでください。":["E17",258144,10944,2736],"f|ねつ":["E17",62112,2880,720],"f|ねつがあります。":["E17",269088,5088,1272],"f|びょうき":["E17",64992,3648,912],"f|びょうきでしたから、かいしゃをやすみました。":["E17",274176,11712,2928],"f|かぜ":["E17",68640,2880,720],"f|かぜをひきました。":["E17",285888,5376,1344],"f|のど":["E17",71520,2496,624],"f|のどがいたいです。":["E17",291264,5280,1320],"f|うわぎ":["E17",74016,3168,792],"f|うわぎをぬいでもいいですか。":["E17",296544,7392,1848],"f|～までに":["E17",77184,2976,744],"f|あしたのじゅうじまでにきてください。":["E17",303936,8736,2184],"f|ですから":["E17",80160,3360,840],"f|あしたはしけんです。ですから、こんばんはでかけません。":["E17",312672,18144,4536],"f|どうしましたか":["E17",83520,4800,1200],"f|「どうしましたか。」「あたまがいたいです。」":["E17",330816,15072,3768],"f|おだいじに":["E17",88320,3936,984],"f|じゃ、おだいじに。":["E17",345888,5088,1272],"f|～なくてもいいです":["E17",92256,5184,1296],"f|あしたはこなくてもいいです。":["E17",350976,7104,1776],"f|ここでしゃしんをとらないでください。":["E17",358080,9216,2304],"f|しんぱいしないでください。":["E17",367296,6912,1728],"f|くすりをのまなければなりません。":["E17",374208,8352,2088],"f|あしたこなくてもいいです。":["E17",382560,6816,1704],"f|にもつはここにおかないでください。":["E17",389376,9024,2256],"m2|どうしましたか。":["N17",98592,4032,1008],"m|きのうからのどがいたくて、ねつもすこしあります。":["N17",0,15552,3888],"m2|そうですか。ちょっとくちをあけてください。":["N17",102624,11232,2808],"m2|かぜですね。このくすりをいちにちさんかいのんでください。":["N17",113856,15744,3936],"m|あのう、あしたもびょういんへこなければなりませんか。":["N17",15552,17952,4488],"m2|いいえ、あしたはこなくてもいいですよ。それから、こんばんはおふろにはいらないでください。":["N17",129600,22752,5688],"m2|おだいじに。":["N17",152352,3360,840],"f|けさ、ナムさんはねつがありましたから、びょういんへいきました。":["L17",581664,16416,4104],"m|びょういんへいきました。":["N17",33504,7680,1920],"f|どうしてびょういんへいきましたか。":["L17",604416,8640,2160],"m|ねつがありましたから。":["N17",41184,7584,1896],"m2|かぜですね。このくすりをのんでください。こんばんはおふろにはいらないでください。":["N17",155712,21408,5352],"f|ナムさんはこんばんおふろにはいってもいいですか。":["L17",643392,12576,3144],"m|いいえ、はいってはいけません。":["N17",48768,9696,2424],"m|あのう、あしたかいしゃへいかなければなりませんか。":["N17",58464,16320,4080],"m2|いいえ、いかなくてもいいですよ。":["N17",177120,7008,1752],"f|ナムさんはあしたかいしゃへいかなければなりませんか。":["L17",687072,14784,3696],"m|いいえ、いかなくてもいいです。":["N17",74784,8928,2232],"f|でも、ナムさんはきんようびまでにレポートをださなければなりません。":["L17",710208,18720,4680],"f|いつまでにレポートをださなければなりませんか。":["L17",728928,12384,3096],"m|きんようびまでです。":["N17",83712,6144,1536],"f|ナムさん、だいじょうぶですか。レポートはしんぱいしないでください。わたしがてつだいます。":["L17",746688,22944,5736],"f|だれがレポートをてつだいますか。":["L17",769632,9120,2280],"m|さとうさんがてつだいます。":["N17",89856,8736,2184],"f|せんしゅう、ナムさんはかぜをひきました。まいにちくすりをのまなければなりませんでした。":["L17",785184,23808,5952],"f|かいしゃへいかなくてもよかったです。":["L17",808992,9024,2256],"f|さとうさんがレポートをてつだいました。":["L17",818016,9984,2496],"f|できます":["E18",0,3936,984],"f|にほんごがすこしできます。":["E18",91008,8832,2208],"f|あらいます":["E18",3936,4032,1008],"f|たべるまえに、てをあらいます。":["E18",99840,9504,2376],"f|ひきます":["E18",7968,3936,984],"f|ピアノをひくことができます。":["E18",109344,8448,2112],"f|うたいます":["E18",11904,4224,1056],"f|カラオケでにほんのうたをうたいます。":["E18",117792,11424,2856],"f|あつめます":["E18",16128,4320,1080],"f|しゅみはきってをあつめることです。":["E18",129216,10944,2736],"f|すてます":["E18",20448,4032,1008],"f|ごみはここにすててください。":["E18",140160,8160,2040],"f|かえます":["E18",24480,3840,960],"f|ぎんこうでドルをえんにかえます。":["E18",148320,11424,2856],"f|うんてんします":["E18",28320,5280,1320],"f|くるまをうんてんすることができますか。":["E18",159744,10656,2664],"f|よやくします":["E18",33600,4896,1224],"f|レストランをよやくしました。":["E18",170400,8064,2016],"f|げんきん":["E18",38496,4032,1008],"f|げんきんではらいます。":["E18",178464,7200,1800],"f|しゅみ":["E18",42528,2976,744],"f|しゅみはなんですか。":["E18",185664,5856,1464],"f|にっき":["E18",45504,3552,888],"f|ねるまえに、にほんごでにっきをかきます。":["E18",191520,13632,3408],"f|かちょう":["E18",49056,3744,936],"f|かちょうはいまかいぎちゅうです。":["E18",205152,9504,2376],"f|ぶちょう":["E18",52800,3936,984],"f|ぶちょうにしりょうをだしました。":["E18",214656,8736,2184],"f|しゃちょう":["E18",56736,4224,1056],"f|しゃちょうはまいあさしちじにきます。":["E18",223392,11136,2784],"f|どうぶつ":["E18",60960,4128,1032],"f|どんなどうぶつがすきですか。":["E18",234528,7584,1896],"f|～メートル":["E18",65088,3168,792],"f|100メートルおよぐことができます。":["E18",242112,9696,2424],"f|～まえに":["E18",68256,2880,720],"f|かいぎのまえに、しりょうをコピーします。":["E18",251808,11520,2880],"f|なかなか":["E18",71136,4032,1008],"f|にほんではなかなかうまをみることができません。":["E18",263328,14016,3504],"f|ぜひ":["E18",75168,2784,696],"f|ぜひベトナムへきてください。":["E18",277344,7968,1992],"f|ほんとうですか":["E18",77952,5184,1296],"f|「らいげつけっこんします。」「ほんとうですか。おめでとうございます。」":["E18",285312,20448,5112],"f|カラオケ":["E18",83136,3840,960],"f|しゅうまつカラオケにいきませんか。":["E18",305760,9888,2472],"f|しつもん":["E18",86976,4032,1008],"f|しつもんがあります。":["E18",315648,5568,1392],"f|ナムさんはにほんごができます。":["E18",321216,9600,2400],"f|くうこうでおかねをかえることができます。":["E18",330816,12096,3024],"f|わたしのしゅみはおんがくです。":["E18",342912,8544,2136],"f|しゅみはしゃしんをとることです。":["E18",351456,9600,2400],"f|ねるまえに、ほんをよみます。":["E18",361056,8064,2016],"m2|ナムさんのしゅみはなんですか。":["N18",144768,7776,1944],"m|うたをうたうことです。にほんのうたもうたうことができますよ。":["N18",0,24672,6168],"m2|すごいですね。こんどいっしょにカラオケにいきませんか。":["N18",152544,15264,3816],"m|いいですね。ぜひ。たなかさんはピアノをひくことができますか。":["N18",24672,25440,6360],"m2|ええ、すこし。でも、さいきんはいそがしいですから、なかなかひくことができません。":["N18",167808,21216,5304],"m|うたをうたうことです。":["N18",50112,7392,1848],"f|ナムさんのしゅみはなんですか。":["L18",560832,8160,2040],"f|えっ、にほんのうたをうたうことができますか。":["L18",568992,13248,3312],"m|ええ、すこし。":["N18",57504,10848,2712],"f|ナムさんはにほんのうたをうたうことができますか。":["L18",587616,13824,3456],"m|はい、すこしできます。":["N18",68352,5568,1392],"m2|わたしはうたはちょっと…。でも、ピアノをひくことができますよ。":["N18",189024,17664,4416],"f|たなかさんはなにができますか。":["L18",627168,9024,2256],"m|ピアノをひくことができます。":["N18",73920,9600,2400],"f|きんようびのよる、さんにんはカラオケにいきました。ナムさんはにほんのうたをたくさんうたいました。":["L18",643488,27456,6864],"f|さんにんはいつカラオケにいきましたか。":["L18",670944,10944,2736],"m|きんようびのよるいきました。":["N18",83520,8448,2112],"f|ナムさんはねるまえに、いつもにほんのうたをききます。":["L18",688992,15360,3840],"f|ナムさんはねるまえに、なにをしますか。":["L18",704352,11520,2880],"m|にほんのうたをききます。":["N18",91968,8736,2184],"m|わたしのしゅみはうたをうたうことです。":["N18",100704,13152,3288],"m|にほんのうたもすこしうたうことができます。":["N18",113856,14304,3576],"m|ねるまえに、いつもにほんのうたをききます。":["N18",128160,16608,4152],"f|のぼります":["E19",0,4128,1032],"f|ふじさんにのぼったことがありますか。":["E19",85152,10272,2568],"f|とまります":["E19",4128,4224,1056],"f|りょかんにとまったことがあります。":["E19",95424,9216,2304],"f|そうじします":["E19",8352,4992,1248],"f|にちようびはそうじしたり、かいものしたりします。":["E19",104640,13632,3408],"f|せんたくします":["E19",13344,5280,1320],"f|まいあさせんたくします。":["E19",118272,7776,1944],"f|なります":["E19",18624,3744,936],"f|さむくなりましたね。":["E19",126048,6240,1560],"f|ねむい":["E19",22368,2880,720],"f|きのうおそくねましたから、ねむいです。":["E19",132288,11232,2808],"f|つよい":["E19",25248,2880,720],"f|このチームはつよいです。":["E19",143520,7872,1968],"f|よわい":["E19",28128,2784,696],"f|わたしはおさけによわいです。":["E19",151392,9504,2376],"f|ちょうし":["E19",30912,3072,768],"f|さいきんからだのちょうしがいいです。":["E19",160896,10560,2640],"f|れんしゅう":["E19",33984,4608,1152],"f|まいにちかいわをれんしゅうしています。":["E19",171456,10752,2688],"f|ゴルフ":["E19",38592,2976,744],"f|ゴルフをしたことがありません。":["E19",182208,7968,1992],"f|すもう":["E19",41568,3456,864],"f|すもうをみたことがありますか。":["E19",190176,9120,2280],"f|いちど":["E19",45024,3360,840],"f|いちどほっかいどうへいきたいです。":["E19",199296,10080,2520],"f|いちども":["E19",48384,3840,960],"f|すしをいちどもたべたことがありません。":["E19",209376,11040,2760],"f|だんだん":["E19",52224,3744,936],"f|にほんごがだんだんじょうずになりました。":["E19",220416,10944,2736],"f|もうすぐ":["E19",55968,4416,1104],"f|もうすぐなつですね。":["E19",231360,7392,1848],"f|おかげさまで":["E19",60384,4416,1104],"f|「おげんきですか。」「はい、おかげさまで。」":["E19",238752,17184,4296],"f|かんぱい":["E19",64800,3264,816],"f|じゃ、かんぱい！":["E19",255936,4608,1152],"f|ダイエット":["E19",68064,4224,1056],"f|ダイエットをしていますから、あまいものはたべません。":["E19",260544,13248,3312],"f|むり":["E19",72288,2496,624],"f|むりをしないでください。":["E19",273792,6432,1608],"f|～たり～たりします":["E19",74784,5088,1272],"f|しゅうまつはえいがをみたり、かいものをしたりします。":["E19",280224,14400,3600],"f|～たことがあります":["E19",79872,5280,1320],"f|にほんへいったことがあります。":["E19",294624,8544,2136],"f|ふじさんにのぼったことがあります。":["E19",303168,9600,2400],"f|にちようびはテニスをしたり、えいがをみたりします。":["E19",312768,14208,3552],"f|さむくなりました。":["E19",326976,5472,1368],"f|にほんごがじょうずになりました。":["E19",332448,8640,2160],"m2|ナムさん、にほんのおさけをのんだことがありますか。":["N19",170880,12480,3120],"m|いいえ、いちどものんだことがありません。":["N19",0,13824,3456],"m2|じゃ、きょういっしょにのみましょう。かんぱい！":["N19",183360,11328,2832],"m|かんぱい！…おいしいですね。":["N19",13824,10944,2736],"m2|ナムさんはしゅうまつなにをしますか。":["N19",194688,9504,2376],"m|そうじしたり、にほんごをべんきょうしたりします。":["N19",24768,15744,3936],"m2|ナムさん、にほんごがじょうずになりましたね。":["N19",204192,10656,2664],"m|いいえ、まだまだです。":["N19",40512,7104,1776],"m2|ナムさん、すもうをみたことがありますか。":["N19",214848,10368,2592],"m|テレビでみたことはありますが、ほんものはいちどもありません。":["N19",47616,19200,4800],"f|ナムさんはテレビですもうをみたことがありますか。":["L19",570720,13536,3384],"m|はい、あります。":["N19",66816,5568,1392],"f|ほんもののすもうをみたことがありますか。":["L19",589536,11520,2880],"m|いいえ、いちどもありません。":["N19",72384,8352,2088],"m2|じゃ、らいしゅういっしょにみにいきましょう。":["N19",225216,9408,2352],"f|つぎのしゅう、ふたりはりょうごくへすもうをみにいきました。":["L19",618144,16032,4008],"f|ふたりはどこへすもうをみにいきましたか。":["L19",634176,11616,2904],"m|りょうごくへいきました。":["N19",80736,6816,1704],"f|ふたりはすもうをみたり、おべんとうをたべたりしました。":["L19",651072,15072,3768],"f|ふたりはなにをしましたか。":["L19",666144,8064,2016],"m|すもうをみたり、おべんとうをたべたりしました。":["N19",87552,13824,3456],"m|すごい！すもうがすきになりました！":["N19",101376,14112,3528],"f|ナムさんはすもうがすきになりましたか。":["L19",697248,11232,2808],"m|はい、すきになりました。":["N19",115488,10464,2616],"m|わたしはりょうごくですもうをみたことがあります。":["N19",125952,16800,4200],"m|たなかさんとすもうをみたり、おべんとうをたべたりしました。":["N19",142752,18336,4584],"m|すもうがすきになりました。":["N19",161088,9792,2448],"f|いります":["E20",0,3264,816],"f|「ビザがいる？」「うん、いる。」":["E20",81408,14112,3528],"f|しらべます":["E20",3264,4512,1128],"f|でんしゃのじかんをしらべます。":["E20",95520,7872,1968],"f|しゅうりします":["E20",7776,5088,1272],"f|じてんしゃをしゅうりしました。":["E20",103392,8256,2064],"f|ぼく":["E20",12864,3168,792],"f|ぼくはいかない。":["E20",111648,4992,1248],"f|きみ":["E20",16032,2592,648],"f|きみもいく？":["E20",116640,4320,1080],"f|～くん":["E20",18624,2400,600],"f|たなかくん、ちょっときて。":["E20",120960,8064,2016],"f|うん":["E20",21024,2304,576],"f|「あしたくる？」「うん、いく。」":["E20",129024,13632,3408],"f|ううん":["E20",23328,3648,912],"f|「もうたべた？」「ううん、まだ。」":["E20",142656,14112,3528],"f|ことば":["E20",26976,3264,816],"f|このことばのいみ、わかる？":["E20",156768,10080,2520],"f|きもの":["E20",30240,3168,792],"f|きものはきれいだね。":["E20",166848,7392,1848],"f|ビザ":["E20",33408,2784,696],"f|ビザはもうとった？":["E20",174240,7296,1824],"f|はじめ":["E20",36192,3360,840],"f|はじめはむずかしかったけど、いまはたのしい。":["E20",181536,15264,3816],"f|おわり":["E20",39552,2976,744],"f|こんげつのおわりにくにへかえる。":["E20",196800,10656,2664],"f|こっち／そっち／あっち":["E20",42528,12000,3000],"f|こっちのほうがやすいよ。":["E20",207456,8352,2088],"f|どっち":["E20",54528,3264,816],"f|どっちがいい？":["E20",215808,4992,1248],"f|このあいだ":["E20",57792,3936,984],"f|このあいだはありがとう。":["E20",220800,7968,1992],"f|～けど":["E20",61728,2496,624],"f|いきたいけど、じかんがない。":["E20",228768,8832,2208],"f|よかったら":["E20",64224,3840,960],"f|よかったら、いっしょにいかない？":["E20",237600,8160,2040],"f|～ない？":["E20",68064,3072,768],"f|こんばん、のみにいかない？":["E20",245760,6432,1608],"f|いいよ":["E20",71136,3264,816],"f|「これ、つかってもいい？」「いいよ。」":["E20",252192,15456,3864],"f|そうだね":["E20",74400,4128,1032],"f|「さむいね。」「そうだね。」":["E20",267648,13536,3384],"f|ごめん":["E20",78528,2880,720],"f|ごめん、おくれた。":["E20",281184,6336,1584],"f|あしたとうきょうへいく。":["E20",287520,7776,1944],"f|きょうはひまだ。":["E20",295296,4896,1224],"f|コーヒー、のむ？":["E20",300192,5568,1392],"f|こんばんひま？":["E20",305760,4704,1176],"f|「ごはんたべた？」「ううん、まだ。」":["E20",310464,15456,3864],"m2|ナム、こんばんひま？":["N20",197472,5952,1488],"m|うん、ひまだけど、どうして？":["N20",0,11040,2760],"m2|えきのまえにあたらしいラーメンやがあるよ。いっしょにいかない？":["N20",203424,14304,3576],"m|いいね。なんじにいく？":["N20",11040,8832,2208],"m2|しちじはどう？":["N20",217728,3840,960],"m|うん、いいよ。じゃ、しちじにえきで。":["N20",19872,15648,3912],"m2|ナム、にちようびひま？":["N20",221568,5952,1488],"m|うん、ひまだけど。なに？":["N20",35520,11040,2760],"m2|しんじゅくにおいしいラーメンやがあるよ。いかない？":["N20",227520,11808,2952],"m|いいね！いくいく！":["N20",46560,7392,1848],"f|にちようび、ふたりはしんじゅくでラーメンをたべました。":["L20",451680,15936,3984],"f|ふたりはなんようびにあいましたか。":["L20",467616,9312,2328],"m|にちようびにあいました。":["N20",53952,7392,1848],"f|ふたりはどこでラーメンをたべましたか。":["L20",483072,10848,2712],"m|しんじゅくでたべました。":["N20",61344,8256,2064],"m2|どう？":["N20",239328,2496,624],"m|すごくおいしい！さいこう！":["N20",69600,11232,2808],"f|ラーメンはどうでしたか。":["L20",512160,7104,1776],"m|すごくおいしかったです。":["N20",80832,7392,1848],"f|ラーメンはまずかったですか。":["L20",526080,8832,2208],"m|いいえ、すごくおいしかったです。":["N20",88224,11424,2856],"f|それから、ふたりはえいがをみました。でも、えいがはあまりおもしろくなかったです。":["L20",544320,25248,6312],"f|えいがはおもしろかったですか。":["L20",569568,8160,2040],"m|いいえ、あまりおもしろくなかったです。":["N20",99648,14784,3696],"m2|えいが、つまらなかったね。":["N20",241824,7104,1776],"m|うん…。でも、ラーメンはさいこうだった！":["N20",114432,17664,4416],"m|にちようび、けんたとしんじゅくでラーメンをたべた。すごくおいしかった。":["N20",132096,29568,7392],"m|それから、えいがをみた。":["N20",161664,8448,2112],"m|えいがはあまりおもしろくなかった。でも、たのしいいちにちだった。":["N20",170112,27360,6840],"f|おもいます":["E21",0,3936,984],"f|あしたはあめがふるとおもいます。":["E21",90048,9312,2328],"f|いいます":["E21",3936,3648,912],"f|たなかさんはあしたやすむといいました。":["E21",99360,11520,2880],"f|たります":["E21",7584,3552,888],"f|おかねがたりません。":["E21",110880,5664,1416],"f|かちます":["E21",11136,3744,936],"f|どちらがかつとおもいますか。":["E21",116544,8256,2064],"f|まけます":["E21",14880,3744,936],"f|にほんはまけたとおもいます。":["E21",124800,8448,2112],"f|やくにたちます":["E21",18624,5376,1344],"f|このじしょはとてもやくにたちます。":["E21",133248,9888,2472],"f|むだ":["E21",24000,2400,600],"f|じかんのむだです。":["E21",143136,5760,1440],"f|ふべん":["E21",26400,3072,768],"f|このまちのこうつうはふべんだとおもいます。":["E21",148896,12480,3120],"f|おなじ":["E21",29472,3360,840],"f|わたしもおなじいけんです。":["E21",161376,8064,2016],"f|すごい":["E21",32832,3456,864],"f|あのひとはすごいですね。":["E21",169440,7584,1896],"f|しゅしょう":["E21",36288,3456,864],"f|しゅしょうはらいげつベトナムへいくといいました。":["E21",177024,12480,3120],"f|しあい":["E21",39744,3360,840],"f|サッカーのしあいをみにいきませんか。":["E21",189504,10080,2520],"f|いけん":["E21",43104,3072,768],"f|ぶちょうのいけんをききました。":["E21",199584,7680,1920],"f|こうつう":["E21",46176,4128,1032],"f|とうきょうはこうつうがべんりだとおもいます。":["E21",207264,12480,3120],"f|さいきん":["E21",50304,4032,1008],"f|さいきん、いそがしいですか。":["E21",219744,8928,2232],"f|たぶん":["E21",54336,2688,672],"f|たなかさんはたぶんこないとおもいます。":["E21",228672,11232,2808],"f|きっと":["E21",57024,3264,816],"f|きっとだいじょうぶだとおもいます。":["E21",239904,9120,2280],"f|ほんとうに":["E21",60288,3456,864],"f|ほんとうにありがとうございました。":["E21",249024,8448,2112],"f|そんなに":["E21",63744,3744,936],"f|そんなにむずかしくないとおもいます。":["E21",257472,9984,2496],"f|～について":["E21",67488,3456,864],"f|にほんのぶんかについてはなします。":["E21",267456,10080,2520],"f|ひさしぶりですね":["E21",70944,5664,1416],"f|たなかさん、ひさしぶりですね。":["E21",277536,8544,2136],"f|～でしょう？":["E21",76608,2976,744],"f|あしたパーティーにいくでしょう？":["E21",286080,7872,1968],"f|もちろん":["E21",79584,3360,840],"f|「きますか。」「もちろんいきます。」":["E21",293952,12384,3096],"f|～でものみませんか":["E21",82944,7104,1776],"f|コーヒーでものみませんか。":["E21",306336,8160,2040],"f|あしたあめがふるとおもいます。":["E21",314496,9312,2328],"f|ねるまえに、「おやすみなさい」といいます。":["E21",323808,11136,2784],"f|とうきょうでサッカーのしあいがあります。":["E21",334944,10368,2592],"f|ちょっとビールでものみませんか。":["E21",345312,9408,2352],"m2|ナムさん、にほんのかいしゃについてどうおもいますか。":["N21",175584,13440,3360],"m|そうですね。みんなよくはたらくとおもいます。でも、かいぎがちょっとながいとおもいます。":["N21",0,37344,9336],"m2|そうですね。あ、ぶちょうはきょうはやくかえるといいました。":["N21",189024,17568,4392],"m|じゃ、こんばんはかいぎがないでしょう？":["N21",37344,11904,2976],"m2|ええ。じゃ、ビールでものみにいきませんか。":["N21",206592,10848,2712],"m|いいですね。":["N21",49248,3360,840],"m2|ナムさん、とうきょうのせいかつについてどうおもいますか。":["N21",217440,14880,3720],"m|でんしゃがべんりだとおもいます。でも、あさのラッシュはほんとうにたいへんです。":["N21",52608,31968,7992],"m2|ナムさん、とうきょうのでんしゃについてどうおもいますか。":["N21",232320,14496,3624],"m|べんりだとおもいます。":["N21",84576,7584,1896],"m2|あさのラッシュはどうですか。":["N21",246816,6144,1536],"m|ほんとうにたいへんです。":["N21",92160,7584,1896],"m2|そうでしょう？わたしもそうおもいます。":["N21",252960,9504,2376],"f|あ、てんきよほうはあしたあめがふるといいましたよ。":["L21",633216,15936,3984],"m2|てんきよほうはなんといいましたか。":["N21",262464,8832,2208],"m|あしたあめがふるといいました。":["N21",99744,10944,2736],"m2|あしたははれるといいましたか。":["N21",271296,7584,1896],"m|いいえ、あめがふるといいました。":["N21",110688,12480,3120],"m|じゃ、あしたはかさがいりますね。":["N21",123168,12960,3240],"m2|あしたはなにがいりますか。":["N21",278880,7008,1752],"m|かさがいります。":["N21",136128,5472,1368],"m|ナムさんはとうきょうのでんしゃはべんりだといいました。":["N21",141600,17760,4440],"m|でも、あさのラッシュはたいへんだといいました。":["N21",159360,16224,4056],"f|しろいシャツをきているひとはたなかさんです。":["E22",73152,12672,3168],"f|はきます":["E22",0,3648,912],"f|あたらしいくつをはいています。":["E22",85824,8544,2136],"f|かぶります":["E22",3648,4224,1056],"f|ぼうしをかぶっているひとはだれですか。":["E22",94368,11520,2880],"f|めがねをかけているひとがかちょうです。":["E22",105888,10656,2664],"f|うまれます":["E22",7872,4224,1056],"f|わたしがうまれたまちはちいさいです。":["E22",116544,10656,2664],"f|わたしたち":["E22",12096,4032,1008],"f|わたしたちがすんでいるアパートはえきのちかくです。":["E22",127200,14400,3600],"f|ぼうし":["E22",16128,3456,864],"f|これはははがかったぼうしです。":["E22",141600,9600,2400],"f|めがね":["E22",19584,3072,768],"f|めがねをなくしました。":["E22",151200,6336,1584],"f|コート":["E22",22656,3072,768],"f|きのうかったコートはあたたかいです。":["E22",157536,10560,2640],"f|スーツ":["E22",25728,3648,912],"f|きのうかったスーツをきます。":["E22",168096,8256,2064],"f|やちん":["E22",29376,3552,888],"f|やちんはいくらですか。":["E22",176352,8064,2016],"f|アパート":["E22",32928,3648,912],"f|えきからちかいアパートがいいです。":["E22",184416,10176,2544],"f|わしつ":["E22",36576,3744,936],"f|わしつがあるアパートをさがしています。":["E22",194592,10080,2520],"f|おしいれ":["E22",40320,3744,936],"f|ふとんはおしいれにいれてください。":["E22",204672,10080,2520],"f|ふとん":["E22",44064,3168,792],"f|ふとんでねたことがありますか。":["E22",214752,8256,2064],"f|おめでとうございます":["E22",47232,6432,1608],"f|おたんじょうびおめでとうございます。":["E22",223008,10176,2544],"f|～ているひと":["E22",53664,3936,984],"f|あそこでコーヒーをのんでいるひとはだれですか。":["E22",233184,14208,3552],"f|～たもの":["E22",57600,3264,816],"f|これはにほんでかったおみやげです。":["E22",247392,11136,2784],"f|～するじかんがありません":["E22",60864,6528,1632],"f|あさごはんをたべるじかんがありません。":["E22",258528,10080,2520],"f|どんな～がいいですか":["E22",67392,5760,1440],"f|どんなへやがいいですか。":["E22",268608,6912,1728],"f|これはわたしがとったしゃしんです。":["E22",275520,10176,2544],"f|めがねをかけているひとはたなかさんです。":["E22",285696,11424,2856],"f|これはははがつくったりょうりです。":["E22",297120,10656,2664],"f|ともだちとえいがをみるやくそくがあります。":["E22",307776,12480,3120],"m|えきからちかいへやがいいです。やちんはななまんえんぐらいがいいです。":["N22",0,30336,7584],"f|じゃ、これはいかがですか。えきからあるいてごふんです。":["L22",460800,16992,4248],"m|わしつがありますね。これはなんですか。":["N22",30336,14784,3696],"f|おしいれです。ふとんをいれるところです。":["L22",490080,12576,3144],"m|そうですか。このへやをみることができますか。":["N22",45120,15552,3888],"f|ええ。いまからいきましょうか。":["L22",516672,8832,2208],"f|ナムさんはあたらしいアパートをさがしています。":["L22",525504,12864,3216],"f|ナムさんはなにをさがしていますか。":["L22",538368,10080,2520],"m|あたらしいアパートをさがしています。":["N22",60672,10176,2544],"m|えきからちかくて、やすいへやがいいです。":["N22",70848,14688,3672],"f|ナムさんはどんなへやがいいですか。":["L22",567936,9888,2472],"f|このへやはどうですか。えきからあるいてごふんです。やちんはななまんえんです。":["L22",577824,22752,5688],"f|えきからごふんのへやはいくらですか。":["L22",600576,10848,2712],"m|ななまんえんです。":["N22",85536,6048,1512],"m|うーん、ちょっとたかいですね…。":["N22",91584,11328,2832],"f|じゃ、こちらは？わしつがあるへやで、ろくまんえんです。":["L22",627072,17760,4440],"f|ナムさんがかりたへやはわしつがあるろくまんえんのへやです。":["L22",644832,16896,4224],"f|ナムさんがかりたへやはどんなへやですか。":["L22",661728,11712,2928],"m|わしつがあるへやです。":["N22",102912,7968,1992],"f|そのへやはいくらですか。":["L22",679392,7584,1896],"m|ろくまんえんです。":["N22",110880,6432,1608],"f|ナムさんはへやをかりました。そのへやはろくまんえんです。":["L22",691584,16896,4224],"f|そのへやにわしつがあります。":["L22",708480,8736,2184],"f|わからないとき、せんせいにききます。":["E23",67584,10464,2616],"f|まわします":["E23",0,4128,1032],"f|このつまみをまわすと、おとがおおきくなります。":["E23",78048,13056,3264],"f|このドアはひくと、あきます。":["E23",91104,9504,2376],"f|パスワードをかえました。":["E23",100608,6432,1608],"f|さわります":["E23",4128,4608,1152],"f|あぶないですから、さわらないでください。":["E23",107040,9888,2472],"f|でます":["E23",8736,3552,888],"f|このボタンをおすと、おつりがでます。":["E23",116928,9984,2496],"f|わたります":["E23",12288,4512,1128],"f|はしをわたると、みぎにぎんこうがあります。":["E23",126912,12960,3240],"f|ふたつめのかどをひだりへまがると、えきがあります。":["E23",139872,14112,3528],"f|おゆ":["E23",16800,2880,720],"f|このボタンをおすと、おゆがでます。":["E23",153984,9792,2448],"f|おと":["E23",19680,2880,720],"f|おとがちいさいとき、ここをまわしてください。":["E23",163776,12576,3144],"f|こしょう":["E23",22560,3552,888],"f|エアコンがこしょうしています。":["E23",176352,7872,1968],"f|みち":["E23",26112,3072,768],"f|みちがわからないとき、ちずをみます。":["E23",184224,10752,2688],"f|こうさてん":["E23",29184,4320,1080],"f|つぎのこうさてんをみぎへまがってください。":["E23",194976,11616,2904],"f|しんごう":["E23",33504,4416,1104],"f|しんごうがあかのとき、わたってはいけません。":["E23",206592,12384,3096],"f|かど":["E23",37920,2976,744],"f|かどにコンビニがあります。":["E23",218976,7200,1800],"f|はし":["E23",40896,3168,792],"f|あのはしをわたってください。":["E23",226176,7680,1920],"f|ちゅうしゃじょう":["E23",44064,4608,1152],"f|ちゅうしゃじょうはビルのうしろにあります。":["E23",233856,11040,2760],"f|～め":["E23",48672,2208,552],"f|ふたつめのしんごうをひだりへまがってください。":["E23",244896,12192,3048],"f|おしょうがつ":["E23",50880,4416,1104],"f|おしょうがつになにをしますか。":["E23",257088,8640,2160],"f|たてもの":["E23",55296,3936,984],"f|あのおおきいたてものはなんですか。":["E23",265728,9888,2472],"f|サイズ":["E23",59232,3360,840],"f|もっとおおきいサイズはありますか。":["E23",275616,8928,2232],"f|～とき":["E23",62592,2880,720],"f|こどものとき、よくかわでおよぎました。":["E23",284544,10848,2712],"f|～と、～":["E23",65472,2112,528],"f|みぎへまがると、ゆうびんきょくがあります。":["E23",295392,11520,2880],"f|ひまなとき、えいがをみます。":["E23",306912,8448,2112],"f|くにへかえるとき、かばんをかいました。":["E23",315360,10656,2664],"f|くにへかえったとき、ともだちにあいました。":["E23",326016,11136,2784],"f|はしをわたります。":["E23",337152,5952,1488],"f|つぎのかどをひだりへまがります。":["E23",343104,9024,2256],"m|すみません。しやくしょはどこですか。":["N23",0,13440,3360],"f|このみちをまっすぐいくと、こうさてんがあります。":["L23",534432,13632,3408],"f|そのこうさてんをみぎへまがると、ひだりにおおきいたてものがあります。それがしやくしょです。":["L23",548064,28416,7104],"m|まっすぐいって、こうさてんをみぎですね。":["N23",13440,14400,3600],"f|ええ、そうです。":["L23",587808,4896,1224],"m|どうもありがとうございました。":["N23",27840,8352,2088],"f|すみません、しやくしょはどこですか。":["L23",599616,12096,3024],"f|おんなのひとはどこへいきますか。":["L23",611712,9024,2256],"m|しやくしょへいきます。":["N23",36192,7968,1992],"m|しやくしょですか。このみちをまっすぐいくと、おおきいこうさてんがあります。":["N23",44160,28992,7248],"f|まっすぐいくと、なにがありますか。":["L23",646176,9984,2496],"m|おおきいこうさてんがあります。":["N23",73152,11616,2904],"m|そのこうさてんをみぎへまがると、ひだりにしやくしょがあります。":["N23",84768,24480,6120],"f|こうさてんをどちらへまがりますか。":["L23",679104,9792,2448],"m|みぎへまがります。":["N23",109248,7104,1776],"f|しやくしょはみぎにありますか。":["L23",694176,9408,2352],"m|いいえ、ひだりにあります。":["N23",116352,9696,2424],"f|ありがとうございます。たすかりました。":["L23",711264,10656,2664],"f|ナムさんはにほんへきたとき、みちがぜんぜんわかりませんでした。でも、いまはみちをおしえることができます。":["L23",721920,31104,7776],"f|ナムさんはにほんへきたとき、みちがわかりましたか。":["L23",753024,14592,3648],"m|いいえ、ぜんぜんわかりませんでした。":["N23",126048,12960,3240],"f|いまはみちをおしえることができますか。":["L23",777888,10944,2736],"m|はい、できます。":["N23",139008,6240,1560],"f|おおきいこうさてんをみぎへまがってください。":["L23",793536,12096,3024],"f|しやくしょはひだりにあります。":["L23",805632,10176,2544],"f|くれます":["E24",0,3552,888],"f|ともだちがたんじょうびにはなをくれました。":["E24",76608,11040,2760],"f|なおします":["E24",3552,4128,1032],"f|たなかさんがにほんごのさくぶんをなおしてくれました。":["E24",87648,15552,3888],"f|つれていきます":["E24",7680,4992,1248],"f|こどもをこうえんへつれていきます。":["E24",103200,11232,2808],"f|つれてきます":["E24",12672,4800,1200],"f|こんどかぞくをつれてきてください。":["E24",114432,9984,2496],"f|えきまでおくりましょうか。":["E24",124416,7296,1824],"f|しょうかいします":["E24",17472,5376,1344],"f|ともだちににほんじんのともだちをしょうかいしてもらいました。":["E24",131712,17664,4416],"f|あんないします":["E24",22848,5184,1296],"f|たなかさんがまちをあんないしてくれました。":["E24",149376,13152,3288],"f|せつめいします":["E24",28032,5376,1344],"f|つかいかたをせつめいしてください。":["E24",162528,9216,2304],"f|コーヒーをいれましょうか。":["E24",171744,7104,1776],"f|おじいさん":["E24",33408,3744,936],"f|おじいさんにほんをよんであげます。":["E24",178848,10848,2712],"f|おばあさん":["E24",37152,3936,984],"f|おばあさんのにもつをもってあげました。":["E24",189696,12096,3024],"f|じゅんび":["E24",41088,3072,768],"f|ともだちにパーティーのじゅんびをてつだってもらいました。":["E24",201792,15072,3768],"f|いみ":["E24",44160,2304,576],"f|たなかさんがことばのいみをおしえてくれました。":["E24",216864,13824,3456],"f|おかし":["E24",46464,3072,768],"f|これはははがつくってくれたおかしです。":["E24",230688,13920,3480],"f|ぜんぶ":["E24",49536,2976,744],"f|ぜんぶたべました。":["E24",244608,5568,1392],"f|じぶんで":["E24",52512,3840,960],"f|じぶんでつくりました。":["E24",250176,6240,1560],"f|ほかに":["E24",56352,3168,792],"f|ほかになにかありますか。":["E24",256416,7296,1824],"f|～てあげます":["E24",59520,4224,1056],"f|ともだちにしゃしんをとってあげました。":["E24",263712,10368,2592],"f|～てもらいます":["E24",63744,4416,1104],"f|たなかさんにかさをかしてもらいました。":["E24",274080,10560,2640],"f|～てくれます":["E24",68160,3936,984],"f|ははがセーターをおくってくれました。":["E24",284640,10656,2664],"f|たすかります":["E24",72096,4512,1128],"f|てつだってくれて、ありがとう。たすかりました。":["E24",295296,13920,3480],"f|たなかさんはわたしにほんをくれました。":["E24",309216,12192,3048],"f|たなかさんにえきまでおくってもらいました。":["E24",321408,11808,2952],"f|「だれがてつだってくれましたか。」「たなかさんがてつだってくれました。」":["E24",333216,20544,5136],"m2|ナムさん、ひっこしはたいへんでしたか。":["N24",183264,10272,2568],"m|ええ。でも、かいしゃのひとがてつだってくれました。":["N24",0,20640,5160],"m2|そうですか。よかったですね。":["N24",193536,7680,1920],"m|すずきさんがくるまをかしてくれましたから、たすかりました。":["N24",20640,18336,4584],"m2|にもつはおおかったですか。":["N24",201216,7200,1800],"m|ええ。さとうさんにはこんでもらいました。":["N24",38976,14880,3720],"f|せんしゅうのどようび、ナムさんはあたらしいアパートへひっこしました。":["L24",528768,18624,4656],"f|ナムさんはいつひっこしましたか。":["L24",547392,9792,2448],"m|せんしゅうのどようびです。":["N24",53856,8352,2088],"f|たなかさんがにもつをはこんでくれました。さとうさんはくるまをかしてくれました。":["L24",563424,22464,5616],"f|だれがにもつをはこんでくれましたか。":["L24",585888,10176,2544],"m|たなかさんがはこんでくれました。":["N24",62208,9696,2424],"f|さとうさんはなにをしてくれましたか。":["L24",603168,10368,2592],"m|くるまをかしてくれました。":["N24",71904,7680,1920],"m|ほんとうにたすかりました。おれいにベトナムりょうりをつくりますね。":["N24",79584,23808,5952],"f|ナムさんはおれいになにをつくりますか。":["L24",638016,11328,2832],"m|ベトナムりょうりをつくります。":["N24",103392,8736,2184],"f|そのよる、ナムさんはふたりにフォーをつくってあげました。":["L24",656544,15168,3792],"f|ナムさんはふたりになにをつくってあげましたか。":["L24",671712,12192,3048],"m|フォーをつくってあげました。":["N24",112128,8064,2016],"f|おいしい！ナムさん、こんどつくりかたをおしえてください！":["L24",690432,16704,4176],"m|せんしゅう、ナムさんがひっこしをしました。わたしはにもつをはこびました。":["N24",120192,31104,7776],"m|さとうさんはナムさんにくるまをかしてあげました。":["N24",151296,16224,4056],"m|ナムさんはわたしたちにフォーをつくってくれました。":["N24",167520,15744,3936],"f|かんがえます":["E25",0,4224,1056],"f|よくかんがえてから、きめます。":["E25",74208,9600,2400],"f|つきます":["E25",4224,3648,912],"f|えきについたら、でんわしてください。":["E25",83808,10176,2544],"f|りゅうがくします":["E25",7872,5088,1272],"f|おかねがあったら、にほんへりゅうがくしたいです。":["E25",93984,12864,3216],"f|としをとります":["E25",12960,5472,1368],"f|としをとっても、しごとをしたいです。":["E25",106848,10272,2568],"f|いなか":["E25",18432,3168,792],"f|いなかへかえったら、ゆっくりやすみます。":["E25",117120,11712,2928],"f|たいしかん":["E25",21600,3840,960],"f|たいしかんでビザをもらいます。":["E25",128832,9408,2352],"f|グループ":["E25",25440,3360,840],"f|グループでいったら、たのしいですよ。":["E25",138240,9696,2424],"f|チャンス":["E25",28800,3360,840],"f|チャンスがあったら、にほんではたらきたいです。":["E25",147936,13152,3288],"f|おく":["E25",32160,2688,672],"f|いちおくえんあったら、なにをしますか。":["E25",161088,11040,2760],"f|もし":["E25",34848,2784,696],"f|もしあめがふったら、いきません。":["E25",172128,9792,2448],"f|いくら～ても":["E25",37632,4416,1104],"f|いくらかんがえても、わかりません。":["E25",181920,9792,2448],"f|てんきん":["E25",42048,3840,960],"f|らいげつおおさかへてんきんします。":["E25",191712,10464,2616],"f|～たら":["E25",45888,2304,576],"f|ひまだったら、あそびにきてください。":["E25",202176,9696,2424],"f|～ても":["E25",48192,2784,696],"f|あめがふっても、いきます。":["E25",211872,7776,1944],"f|いっぱいのみましょう":["E25",50976,5952,1488],"f|しごとがおわったら、いっぱいのみましょう。":["E25",219648,11328,2832],"f|いろいろおせわになりました":["E25",56928,7488,1872],"f|ぶちょう、いろいろおせわになりました。":["E25",230976,10464,2616],"f|がんばります":["E25",64416,4512,1128],"f|にほんごのべんきょう、がんばってください。":["E25",241440,10656,2664],"f|どうぞおげんきで":["E25",68928,5280,1320],"f|じゃ、どうぞおげんきで。":["E25",252096,7296,1824],"f|おかねがあったら、りょこうします。":["E25",259392,8832,2208],"f|ひまだったら、てつだってください。":["E25",268224,9408,2352],"f|やすかったら、かいます。":["E25",277632,7392,1848],"f|にちようびでも、はたらきます。":["E25",285024,8928,2232],"f|もしいちおくえんあったら、なにをしますか。":["E25",293952,11712,2928],"m2|ナムさん、らいげつからおおさかですね。":["N25",183552,10176,2544],"m|はい。ぶちょう、いろいろおせわになりました。":["N25",0,14592,3648],"m2|おおさかへいっても、がんばってください。":["N25",193728,8640,2160],"m|はい、がんばります。":["N25",14592,6624,1656],"m2|とうきょうへきたら、ぜひれんらくしてください。":["N25",202368,11808,2952],"m|はい、かならずれんらくします。":["N25",21216,12000,3000],"m2|じゃ、どうぞおげんきで。":["N25",214176,5952,1488],"m|ぶちょうもおげんきで。":["N25",33216,6816,1704],"f|らいげつ、ナムさんはおおさかのししゃへてんきんします。":["L25",465888,15648,3912],"f|ナムさんはらいげつどこへてんきんしますか。":["L25",481536,12384,3096],"m|おおさかのししゃへてんきんします。":["N25",40032,11520,2880],"f|ナムさんはいつおおさかへてんきんしますか。":["L25",501504,12192,3048],"m|らいげつです。":["N25",51552,4608,1152],"f|ナムさん、おおさかへいっても、れんらくしてくださいね。":["L25",517632,14016,3504],"m|もちろん！おおさかについたら、すぐでんわします。":["N25",56160,18144,4536],"f|ナムさんはおおさかについたら、なにをしますか。":["L25",545376,12960,3240],"m|すぐでんわします。":["N25",74304,9504,2376],"m2|じかんがあったら、おおさかじょうをみにいってください。たこやきもおいしいですよ。":["N25",220128,19488,4872],"f|おおさかではなにがおいしいですか。":["L25",583200,9696,2424],"m|たこやきがおいしいです。":["N25",83808,8448,2112],"m|はい！いろいろおせわになりました。":["N25",92256,12672,3168],"f|あめがふっても、ナムさんはまいあさにほんごをべんきょうします。おおさかでもがんばります。":["L25",608352,24768,6192],"f|あめのひもにほんごをべんきょうしますか。":["L25",633120,10944,2736],"m|はい、あめがふってもべんきょうします。":["N25",104928,13440,3360],"m|らいげつ、おおさかへてんきんする。":["N25",118368,11904,2976],"m|おおさかについたら、すぐでんわするね。":["N25",130272,14112,3528],"m|じかんがあったら、おおさかじょうをみにいく。たこやきもたべたい！":["N25",144384,25056,6264],"m|おおさかでもにほんごのべんきょう、がんばるよ。":["N25",169440,14112,3528],"f|わたしはナムです。ベトナムじんです。ガスがいしゃのしゃいんです。まいあさろくじにおきます。でんしゃでかいしゃへいきます。かいしゃははちじからごじまでです。どようびとにちようびはやすみです。":["E0",0,55104,13776],"f|わたしのへやはにかいにあります。へやにベッドとつくえがあります。つくえのうえにパソコンとかぞくのしゃしんがあります。まどのちかくにおおきいきがあります。きのしたにねこがいます。":["E0",55104,58368,14592],"f|たなかさんこんしゅうのどようび、いっしょにえいがをみにいきませんか。えいがはごごにじからです。いちじはんにえきのまえであいましょう。それから、よるはラーメンをたべにいきたいです。ナム":["E0",113472,55680,13920],"f|さくらとしょかん・げつようびはやすみです。・かようびからきんようびまではごぜんくじからごごしちじまでです。・どようびとにちようびはごぜんじゅうじからごごごじまでです。・ほんはにしゅうかんかりることができます。・としょかんのなかでたべものをたべないでください。":["E0",169152,76224,19056],"f|せんしゅうのにちようび、ともだちとふじさんにのぼりました。あさごじにおきて、バスでいきました。やまのうえはとてもさむかったですが、けしきがきれいでした。わたしはそれまでふじさんにのぼったことがありませんでしたから、とてもうれしかったです。こんどはふゆのほっかいどうへいきたいです。":["E0",245376,84384,21096],"f|ナムさんらいしゅうのかいぎはすいようびのごごさんじからです。かいぎのまえに、しりょうをじゅうまいコピーしてください。もしじかんがなかったら、わたしがコピーしますから、かようびまでにれんらくしてください。たなか":["E0",329760,63744,15936],"f|くち":["C",521184,2688,672],"f|ひがしぐち":["C",523872,4320,1080],"f|いりぐち":["C",528192,3456,864],"f|みみ":["C",531648,2688,672],"f|ふつか":["C",534336,3168,792],"f|よっつ":["C",537504,2880,720],"f|しがつ":["C",540384,3456,864],"f|いつつ":["C",543840,2880,720],"f|ごがつ":["C",546720,3264,816],"f|むっつ":["C",549984,2976,744],"f|ろくじ":["C",552960,3264,816],"f|むいか":["C",556224,3072,768],"f|ななつ":["C",559296,3264,816],"f|しちじ":["C",562560,3456,864],"f|やっつ":["C",566016,2976,744],"f|はちじ":["C",568992,3456,864],"f|ようか":["C",572448,3168,792],"f|ここのつ":["C",575616,3744,936],"f|くじ":["C",579360,2784,696],"f|とお":["C",582144,2592,648],"f|じゅうじ":["C",584736,3264,816],"f|とうきょう":["C",588000,3744,936],"f|にしぐち":["C",591744,3936,984],"f|かんさい":["C",595680,3648,912],"f|みなみぐち":["C",599328,4128,1032],"f|きたぐち":["C",603456,3840,960],"f|ほっかいどう":["C",607296,4416,1104],"f|やま":["C",611712,2496,624],"f|ふじさん":["C",614208,3648,912],"f|しろい":["C",617856,3360,840],"f|しろいシャツ":["C",621216,7392,1848],"f|こんにちは。これはテストです。":["C",628608,10944,2736],"m|こんにちは。これはテストです。":["NC",0,11808,2952],"f|こんにちは。日本語の勉強を頑張りましょう。":["C",650496,18048,4512],"m|こんにちは。日本語の勉強を頑張りましょう。":["NC",11808,16608,4152],"f|こんにちは。":["C",685248,4032,1008],"m|こんにちは。":["NC",28416,3456,864],"_sil":["C",693312,2208,552]};

const SPK = { '田中': '田中（たなか）', 'ナム': 'ナム', '店員': '店員（てんいん）', '駅員': '駅員（えきいん）', '局員': '局員（きょくいん）', '運転手': '運転手（うんてんしゅ）', '銀行員': '銀行員（ぎんこういん）', '医者': '医者（いしゃ）', '女の人': '女（おんな）の人（ひと）', '部長': '部長（ぶちょう）', '健太': '健太（けんた）', '佐藤': '佐藤（さとう）' };
let gL = (() => { const mx = Math.min(Math.max(1, S.settings.maxL || 1), LESSONS.length), d = S.gdone || {}; for (let l = 1; l <= mx; l++) if (!d[l]) return l; return mx; })(), gVi = true, gRole = '', gOpen = new Set();
const LOA = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>';
const sayBtnSp = (t, sp, sps) => { if (!canListen()) return ''; const v = spkVoice(sp, sps); return `<button type="button" class="say" data-say="${esc(readOf(t))}" data-g="${v.g}" data-p="${v.pitch}" aria-label="Nghe">${LOA}</button>`; };
const sayBtn = t => canListen() ? `<button type="button" class="say" data-say="${esc(readOf(t))}" aria-label="Nghe">${LOA}</button>` : '';
let qState = null;
function quizInit(l) {
  if (qState && qState.l === l) return;
  qState = { l, ord: (QUIZ[l] || []).map(q => shuffle(q[2].map((_, i) => i))), ans: {} };
}
function quizHTML(l) {
  const qs = QUIZ[l] || []; if (!qs.length) return '';
  quizInit(l);
  const done = Object.keys(qState.ans).length, ok = Object.entries(qState.ans).filter(([i, a]) => qs[i][3] === a).length;
  const best = (S.gquiz || {})[l];
  return `<section id="quiz"><h2>Luyện tập (${qs.length} câu)</h2><p class="note">Chọn đáp án đúng điền vào chỗ ＿＿.${best !== undefined ? ` Điểm cao nhất: ${best}/${qs.length}.` : ''}</p>
    ${qs.map((q, i) => { const a = qState.ans[i];
      return `<div class="qz"><div class="qq jp"><span class="gnum">${i + 1}</span><span>${ruby(q[0]).replace(/＿＿/g, '<span class="blank">＿＿</span>')}</span></div>${q[1] ? `<div class="gvi">${esc(q[1])}</div>` : ''}
      <div class="qopts">${qState.ord[i].map(o => `<button type="button" class="qo jp${a !== undefined ? (o === q[3] ? ' right' : o === a ? ' wrong' : '') : ''}" data-qi="${i}" data-opt="${o}" ${a !== undefined ? 'disabled' : ''}>${ruby(q[2][o])}</button>`).join('')}</div>
      ${a !== undefined ? `<p class="qexp ${a === q[3] ? 'ok' : 'bad'}">${a === q[3] ? 'Đúng.' : 'Chưa đúng.'} ${ruby(q[4])}</p>` : ''}</div>`; }).join('')}
    ${done === qs.length ? `<div class="qres"><b>Kết quả: ${ok}/${qs.length}</b> <button type="button" id="qReset">Làm lại</button></div>` : ''}</section>`;
}
function answerQ(i, o) {
  if (!qState || qState.ans[i] !== undefined) return;
  qState.ans[i] = o;
  const qs = QUIZ[qState.l];
  if (Object.keys(qState.ans).length === qs.length) {
    const ok = Object.entries(qState.ans).filter(([k, a]) => qs[k][3] === a).length;
    S.gquiz = S.gquiz || {}; if (!(S.gquiz[qState.l] >= ok)) { S.gquiz[qState.l] = ok; save(); }
  }
  const y = window.scrollY; renderGram(); renderGsrsBar(); window.scrollTo(0, y);
}
function renderGram() {
  S.gdone = S.gdone || {};
  $('#gchips').innerHTML = LESSONS.map(L => `<button type="button" class="chip" data-gl="${L.l}" aria-pressed="${L.l === gL}">Bài ${L.l}${S.gdone[L.l] ? ' ✓' : ''}</button>`).join('');
  const L = LESSONS.find(x => x.l === gL), K = L.k;
  const pts = L.p.map((p, i) => `<article class="gp"><h3 class="gpn jp"><span class="gnum">${i + 1}</span>${ruby(p.n)}</h3><p>${ruby(p.d)}</p>${p.ex.map(e => `<div class="gex"><div class="jp gjp">${ruby(e[0])}</div><div class="gvi">${esc(e[1])}</div>${sayBtn(e[0])}</div>`).join('')}</article>`).join('');
  const roles = K.s.map(([sp, vi]) => `<button type="button" class="chip" data-role="${esc(sp)}" aria-pressed="${gRole === sp}">${ruby(SPK[sp] || sp)} · ${esc(vi)}</button>`).join('');
  const lines = K.lines.map(([sp, jp, vi], i) => {
    const hidden = gRole === sp && !gOpen.has(i);
    const label = (K.s.find(x => x[0] === sp) || [, ''])[1];
    return `<div class="kl${gRole === sp ? ' me' : ''}" data-line="${i}"><div class="ksp"><b class="jp">${ruby(SPK[sp] || sp)}</b><small>${esc(label)}</small></div><div class="kbody">${hidden ? `<button type="button" class="reveal" data-i="${i}">Lượt của bạn: tự nói câu này, rồi bấm để xem câu mẫu</button>` : `<div class="jp kjp">${ruby(jp)}</div>${gVi ? `<div class="gvi">${esc(vi)}</div>` : ''}`}<div class="micout" id="mo-${i}"></div></div><div class="kact">${hidden ? '' : sayBtnSp(jp, sp, K.s.map(x => x[0]))}<button type="button" class="mic" data-mic="${i}" aria-label="Nói thử câu này">Nói thử</button></div></div>`;
  }).join('');
  $('#gbody').innerHTML = `<header class="ghead"><div><p class="glabel">Bài ${L.l}</p><h2 class="gtitle">${esc(L.t)}</h2></div>
    <div class="row"><button type="button" id="gDone" aria-pressed="${!!S.gdone[L.l]}">${S.gdone[L.l] ? 'Đã học bài này ✓' : 'Đánh dấu đã học'}</button><button type="button" id="gVocab">Ôn từ vựng bài ${L.l}</button></div></header>
    <h2>Điểm ngữ pháp</h2><div class="gps">${pts}</div>
    <h2>Hội thoại: ${esc(K.t)}</h2>
    <div class="kctl"><div class="row"><span class="note">Nhập vai:</span><button type="button" class="chip" data-role="" aria-pressed="${!gRole}">Chỉ đọc</button>${roles}</div>
    <div class="row"><button type="button" class="chip" id="gViBtn" aria-pressed="${gVi}">Nghĩa tiếng Việt: ${gVi ? 'bật' : 'tắt'}</button></div></div>
    <div class="row kplay">${canListen() ? `<button type="button" id="kPlay" class="pri">Nghe cả đoạn</button><button type="button" id="kShadow">Nghe chép &amp; nói theo</button><button type="button" id="kStop">Dừng</button><span class="note" id="kPlayNote"></span>` : '<span class="note">Máy chưa có giọng đọc tiếng Nhật nên chưa nghe được hội thoại.</span>'}</div>
    <div class="kaiwa">${lines}</div>
    <h3 class="knh">Lưu ý</h3><ul class="kn">${K.n.map(n => `<li>${ruby(n)}</li>`).join('')}</ul>
    ${quizHTML(L.l)}
    <div class="row gnav">${gL > 1 ? `<button type="button" data-gl="${gL - 1}">← Bài ${gL - 1}</button>` : ''}${gL < LESSONS.length ? `<button type="button" data-gl="${gL + 1}" class="pri">Bài ${gL + 1} →</button>` : ''}</div>`;
}
function gotoGram(l) { stopKaiwa(); gL = l; gRole = ''; gOpen = new Set(); qState = null; renderGram(); $('#v-ngu-phap').scrollIntoView({ block: 'start' }); }
$('#gchips').addEventListener('click', e => { const b = e.target.closest('[data-gl]'); if (b) gotoGram(+b.dataset.gl); });
$('#gbody').addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.say !== undefined) speak(t.dataset.say, t.dataset.g ? { g: t.dataset.g, pitch: +t.dataset.p } : undefined);
  else if (t.dataset.gl) gotoGram(+t.dataset.gl);
  else if (t.dataset.role !== undefined) { gRole = t.dataset.role; gOpen = new Set(); renderGram(); }
  else if (t.classList.contains('reveal')) { gOpen.add(+t.dataset.i); renderGram(); }
  else if (t.dataset.qi !== undefined) { answerQ(+t.dataset.qi, +t.dataset.opt); }
  else if (t.id === 'qReset') { qState = null; renderGram(); $('#quiz').scrollIntoView({ block: 'start' }); }
  else if (t.id === 'gViBtn') { gVi = !gVi; renderGram(); }
  else if (t.dataset.mic !== undefined) { const K = LESSONS.find(x => x.l === gL).k; micStart(K.lines[+t.dataset.mic][1], $('#mo-' + t.dataset.mic), t); }
  else if (t.id === 'kPlay') playKaiwa();
  else if (t.id === 'kShadow') { stopKaiwa(); viewY.nghe = 0; location.hash = 'nghe'; setTimeout(() => tkStart(gL, { src: 'kaiwa' }), 0); }
  else if (t.id === 'kStop') stopKaiwa();
  else if (t.id === 'gDone') { S.gdone = S.gdone || {}; S.gdT = S.gdT || {}; S.gdone[gL] = !S.gdone[gL]; S.gdT[gL] = Date.now(); save(); renderGram(); renderGsrsBar(); }
  else if (t.id === 'gVocab') { fL = gL; document.querySelectorAll('#lchips .chip').forEach(c => c.setAttribute('aria-pressed', +c.dataset.l === fL)); $('#q').value = ''; location.hash = 'tra-cuu'; }
});

/* ===== Ôn ngữ pháp theo lịch (SRS) ===== */
const G_NEW_PER_DAY = 10;
function gItems() {
  S.gdone = S.gdone || {}; S.gquiz = S.gquiz || {}; S.gcards = S.gcards || {};
  const out = [];
  LESSONS.forEach(L => {
    if (!S.gdone[L.l] && S.gquiz[L.l] === undefined) return;
    (QUIZ[L.l] || []).forEach((q, i) => out.push({ id: `q:${L.l}:${i}`, l: L.l, type: 'q', q }));
    L.p.forEach((p, pi) => p.ex.forEach((e, ei) => out.push({ id: `e:${L.l}:${pi}:${ei}`, l: L.l, type: 'e', p, e })));
  });
  return out;
}
function gNewLeft() { if (S.gNewDay !== today()) { S.gNewDay = today(); S.gNewCount = 0; } return Math.max(0, G_NEW_PER_DAY - (S.gNewCount || 0)); }
function gsrsCounts() {
  const t = today(), it = gItems();
  return { due: it.filter(x => S.gcards[x.id] && S.gcards[x.id].due <= t).length, fresh: Math.min(gNewLeft(), it.filter(x => !S.gcards[x.id]).length), total: it.length };
}
let GQ = [], gcur = null, gsess = null, gluu = null;
function renderGsrsBar() {
  const c = gsrsCounts();
  $('#gsrsBar').innerHTML = `<div class="gbar"><div><b>Ôn ngữ pháp theo lịch</b> <span class="note">${c.total ? `· ${c.due} thẻ đến hạn, ${c.fresh} thẻ mới hôm nay (${c.total} thẻ đã mở)` : '· Bấm "Đánh dấu đã học" hoặc làm phần Luyện tập của một bài để mở thẻ ôn ngữ pháp của bài đó.'}</span></div>${c.due + c.fresh ? '<button type="button" class="pri" id="gsStart">Ôn ngay</button>' : ''}</div>`;
}
function gsStart(opt) {
  opt = opt || {}; gluu = null;
  const t = today(), it = gItems();
  const due = shuffle(it.filter(x => S.gcards[x.id] && S.gcards[x.id].due <= t));
  const fresh = it.filter(x => !S.gcards[x.id]).slice(0, gNewLeft());
  GQ = due.concat(fresh).slice(0, opt.cap || Infinity).map(x => ({ x })); gsess = { total: GQ.length, tu: GQ.length, done: 0, ok: 0, plan: !!opt.plan, day: today() };
  $('#gsrs').classList.remove('hide'); ['#gchips', '#gbody', '#gsrsBar'].forEach(x => $(x).classList.add('hide'));
  gsNext(); lenDau();
}
function gsEnd() { gcur = gluu = null; $('#gsrs').classList.add('hide'); ['#gchips', '#gbody', '#gsrsBar'].forEach(x => $(x).classList.remove('hide')); renderGsrsBar(); renderGram(); renderHome(); }
// Đã chọn đáp án mà chưa bấm Tiếp thì chọn lại câu này; không thì quay về thẻ vừa chấm
function gsHoanTac() {
  if (gcur && gcur.result !== undefined) { delete gcur.result; gsVe(); return; }
  if (!gluu) return; const x = gluu; gluu = null; traLai(x); GQ = x.Q; gsess = x.sess; gcur = { x: x.cur.x, again: x.cur.again }; gsVe(); if (gcur.x.type === 'e') $('#gsFlip').click();
}
function gsNext() { gcur = GQ.shift(); gsVe(); }
function gsVe() {
  if (!gcur) { if (gsess.plan && gsess.day === today() || gsess.total && !stepInfo('gram').n) planDone('gram'); $('#gsrs').innerHTML = `<div class="card"><span class="stamp">済（す）み</span><div class="bigm">Xong phần ôn ngữ pháp!</div><p class="mean">${gsess.tu} thẻ · đúng ngay ${gsess.ok} thẻ</p><div class="pnext">${gsess.plan ? planNextBtn() : ''}<button type="button" class="${gsess.plan && planNext() ? '' : 'pri'}" id="gsBack">Quay lại</button></div>${gluu ? '<button type="button" id="gsUndo">Hoàn tác thẻ cuối</button>' : ''}</div>`; return; }
  const x = gcur.x, pct = Math.round(gsess.done / Math.max(1, gsess.total) * 100), st = S.gcards[x.id];
  let body, act;
  if (x.type === 'q') {
    gcur.ord = shuffle(x.q[2].map((_, i) => i));
    body = `<div class="qq jp"><span>${ruby(x.q[0]).replace(/＿＿/g, '<span class="blank">＿＿</span>')}</span></div>${x.q[1] ? `<div class="gvi">${esc(x.q[1])}</div>` : ''}<div id="gsFb"></div>`;
    act = `<div class="qopts gsopts">${gcur.ord.map(o => `<button type="button" class="qo jp" data-go="${o}">${ruby(x.q[2][o])}</button>`).join('')}</div><div class="gsn" id="gsN"></div>`;
  } else {
    body = `<div class="ask">Câu này nghĩa là gì? Tự nói ra rồi xem đáp án.</div><div class="ex jp gsex">${ruby(x.e[0])}</div><div id="gsFb"></div>`;
    act = '<div class="gsn" id="gsN"><button type="button" class="pri" id="gsFlip">Xem đáp án</button></div>';
  }
  $('#gsrs').innerHTML = `<div class="hocb"><button type="button" class="thoat" id="gsQuit" aria-label="Dừng ôn ngữ pháp"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="bar"><i style="width:${pct}%"></i></div><span class="con">còn ${GQ.length + 1} thẻ</span><button type="button" id="gsUndo" class="undo${gluu ? '' : ' hide'}">Hoàn tác</button></div><div class="card gscard"><span class="tag">Bài ${x.l} · ${x.type === 'q' ? 'Chọn đáp án' : 'Hiểu câu'}</span><span class="stamp">${memLabel(st)}</span>${body}</div><div class="gsact">${act}</div>`; // chỗ bấm nằm riêng ở dưới, vừa tầm ngón cái, không xê dịch khi hiện giải thích
}
function gsGrade(ok) {
  const x = gcur.x, t = today(); gluu = Object.assign(chup('gcards', x.id, 'gram'), { Q: GQ.slice(), cur: gcur, sess: Object.assign({}, gsess) });
  if (gcur.again) { if (!ok) GQ.push({ x, again: true }); else gsess.done++; chamXong(gluu); return gsNext(); }
  if (!S.gcards[x.id]) { gNewLeft(); S.gNewCount = (S.gNewCount || 0) + 1; }
  const c = fsrsNext(S.gcards[x.id], ok ? 3 : 1, t);
  if (ok) gsess.ok++;
  else { c.lapses = (c.lapses || 0) + 1; GQ.push({ x, again: true }); gsess.total++; }
  c.u = Date.now(); S.gcards[x.id] = c; S.days[t] = (S.days[t] || 0) + 1; gsess.done++; chamXong(gluu); save(); gsNext();
}
$('#gsrsBar').addEventListener('click', e => { if (e.target.id === 'gsStart') gsStart(); });
$('#gsrs').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || !gsess) return;
  if (b.id === 'gsQuit' || b.id === 'gsBack') return gsEnd();
  if (b.id === 'gsUndo') return gsHoanTac();
  if (b.dataset.say !== undefined) return speak(b.dataset.say);
  if (!gcur) return;
  if (b.id === 'gsNext') return gsGrade(gcur.result);
  if (b.dataset.gg !== undefined) return gsGrade(b.dataset.gg === '1');
  const x = gcur.x;
  if (b.dataset.go !== undefined && gcur.result === undefined) {
    const o = +b.dataset.go, ok = o === x.q[3]; gcur.result = ok; $('#gsUndo').classList.remove('hide');
    document.querySelectorAll('#gsrs .qo').forEach(btn => { const v = +btn.dataset.go; btn.disabled = true; if (v === x.q[3]) btn.classList.add('right'); else if (v === o) btn.classList.add('wrong'); });
    $('#gsFb').innerHTML = `<p class="qexp ${ok ? 'ok' : 'bad'}">${ok ? 'Đúng.' : 'Chưa đúng.'} ${ruby(x.q[4])}</p>`; $('#gsN').innerHTML = '<button type="button" class="pri" id="gsNext">Tiếp</button>'; $('#gsFb').scrollIntoView({ block: 'nearest' }); // màn thấp: thẻ tự cuộn tới lời giải thích
    $('#gsNext').focus({ preventScroll: true });
  }
  if (b.id === 'gsFlip') {
    $('#gsFb').innerHTML = `<div class="mean">${esc(x.e[1])}</div><p class="note">Ngữ pháp: <b class="jp">${ruby(x.p.n)}</b> · Bài ${x.l}</p>${sayBtn(x.e[0])}`; $('#gsN').innerHTML = `<div class="grades g2"><button type="button" class="g0" data-gg="0">Chưa hiểu<small>ôn lại ngay</small></button><button type="button" class="g1" data-gg="1">Đã hiểu<small>${gcur.again ? 'xong' : days(fPreview(S.gcards[x.id], 3))}</small></button></div>`;
  }
});

/* ===== Kanji N5 ===== */
const KEX = {};
KANJI.forEach(k => { KEX[k[0]] = W.filter(w => w.k && w.k.includes(k[0]) && !w.k.includes('～')).sort((a, b) => a.k.length - b.k.length || a.l - b.l).slice(0, 4); });
let kSel = '日';
function renderKanji() {
  $('#kgrid').innerHTML = KANJI.map(k => `<button type="button" class="kc${kSel === k[0] ? ' on' : ''}" data-k="${k[0]}" aria-pressed="${kSel === k[0]}"><b class="jp">${k[0]}</b><i>${esc(k[1])}</i></button>`).join('');
  const k = KANJI.find(x => x[0] === kSel);
  const ki = KANJI.indexOf(k), kn = d => { const x = KANJI[(ki + d + KANJI.length) % KANJI.length]; return `<button type="button" data-kq="${x[0]}" aria-label="${d < 0 ? 'Chữ trước' : 'Chữ sau'}: ${x[0]}">${d < 0 ? '‹ ' : ''}<span class="jp">${x[0]}</span>${d > 0 ? ' ›' : ''}</button>`; };
  $('#kdetail').innerHTML = k ? `<div class="kdn">${kn(-1)}<button type="button" data-kbang>Bảng chữ</button>${kn(1)}</div><article class="kd"><div class="kdl"><div class="kvgbox">${strokeSVG(k[0])}</div><div class="kvgctl"><button type="button" id="kAnim" class="pri">Xem cách viết</button><button type="button" id="kStep">Từng nét</button></div><p class="note kvgn">${KVG[k[0]] ? KVG[k[0]].p.length + ' nét' : ''}</p></div><div class="kdinfo">
    <div class="hv">${esc(k[1])}</div><div class="mean">${esc(k[4])}</div>
    <dl><dt>Âm On</dt><dd class="jp">${esc(k[2])}</dd><dt>Âm Kun</dt><dd class="jp">${esc(k[3])}</dd><dt>Bộ thủ</dt><dd class="jp">${ruby(k[5])}</dd><dt>Cách nhớ</dt><dd>${ruby(k[6])}</dd></dl>
    ${(KEXTRA[k[0]] || []).length ? `<div class="kdex"><b>Ví dụ</b>${KEXTRA[k[0]].map(([j, v]) => `<div><span class="jp">${ruby(j)}</span> · ${esc(v)}</div>`).join('')}</div>` : ''}
    ${KEX[k[0]].length ? `<div class="kdex"><b>Từ trong sổ có chữ này</b>${KEX[k[0]].map(w => `<div><span class="jp">${esc(w.k)}</span> <span class="jp ir">${esc(w.r)}</span> · ${esc(w.m)} <span class="gl">Bài ${w.l}</span></div>`).join('')}</div>` : ''}
    ${canListen() ? `<button type="button" class="say" data-say="${esc(KEX[k[0]][0] ? KEX[k[0]][0].r : readOf((KEXTRA[k[0]] || [['']])[0][0]))}">Nghe từ ví dụ</button>` : ''}
  </div></article>` : '';
}
$('#kgrid').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; kSel = b.dataset.k; kStepN = -1; kAnimT.forEach(clearTimeout); renderKanji(); $('#kdetail').scrollIntoView({ block: 'nearest' }); });
$('#kdetail').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.kq) { kSel = b.dataset.kq; kStepN = -1; kAnimT.forEach(clearTimeout); renderKanji(); return; }
  if (b.dataset.kbang !== undefined) { $('#kgrid .on').scrollIntoView({ block: 'center', behavior: RM.matches ? 'auto' : 'smooth' }); return; }
  if (b.dataset.say) speak(b.dataset.say);
  else if (b.id === 'kAnim') animateStrokes();
  else if (b.id === 'kStep') stepStroke();
});
/* Thứ tự nét (dữ liệu KanjiVG) */
let kStepN = -1, kAnimT = [];
function strokeSVG(c) {
  const d = KVG[c]; if (!d) return `<div class="kdbig jp">${c}</div>`;
  return `<svg class="kvg" viewBox="0 0 109 109" role="img" aria-label="Thứ tự nét chữ ${c}"><g class="ghost">${d.p.map(p => `<path d="${esc(p)}"/>`).join('')}</g><g class="ink">${d.p.map((p, i) => `<path d="${esc(p)}" data-i="${i}"/>`).join('')}</g><g class="num">${d.n.map(([x, y], i) => `<text x="${x}" y="${y}">${i + 1}</text>`).join('')}</g></svg>`;
}
function strokeState(n, animLast) {
  const paths = document.querySelectorAll('#kdetail .ink path'), nums = document.querySelectorAll('#kdetail .num text');
  paths.forEach((p, i) => {
    const L = p.getTotalLength ? p.getTotalLength() : 100;
    p.style.transition = 'none'; p.style.strokeDasharray = L; p.style.strokeDashoffset = i < n || (animLast && i === n) ? 0 : L;
    if (animLast && i === n) { p.style.strokeDashoffset = L; p.getBoundingClientRect(); p.style.transition = `stroke-dashoffset ${Math.max(0.35, L / 120)}s ease-in-out`; p.style.strokeDashoffset = 0; }
  });
  nums.forEach((t, i) => t.classList.toggle('on', i < n || (animLast && i === n)));
}
function animateStrokes() {
  kAnimT.forEach(clearTimeout); kAnimT = []; kStepN = -1;
  const paths = document.querySelectorAll('#kdetail .ink path'); if (!paths.length) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { strokeState(paths.length); return; }
  strokeState(0); let t = 200;
  paths.forEach((p, i) => { kAnimT.push(setTimeout(() => strokeState(i, true), t)); t += Math.max(350, p.getTotalLength() / 120 * 1000) + 250; });
}
function stepStroke() {
  kAnimT.forEach(clearTimeout); kAnimT = [];
  const total = document.querySelectorAll('#kdetail .ink path').length; if (!total) return;
  kStepN = kStepN < 0 || kStepN >= total - 1 ? 0 : kStepN + 1;
  strokeState(kStepN, true);
  $('#kStep').textContent = kStepN >= total - 1 ? 'Xem lại từng nét' : `Nét tiếp (${kStepN + 1}/${total})`;
}

/* ===== Bài kiểm tra tổng hợp (mỗi 5 bài) ===== */
const BLOCKS = [[1, 5], [6, 10], [11, 15], [16, 20], [21, 25], [1, 25]];
let tState = null;
/* Đề đang làm được cất riêng sau mỗi lần chọn, để điện thoại đóng app giữa chừng vẫn làm tiếp được */
const DE_KEY = KEY + '.de';
function docDe() { try { const d = JSON.parse(localStorage.getItem(DE_KEY)); return d && Array.isArray(d.qs) && d.qs.length === d.N && d.qs.every(q => q && Array.isArray(q.opts)) && isMap(d.pick) && blockName(d.b) ? d : null; } catch (e) { return null; } }
function boDe() { try { localStorage.removeItem(DE_KEY); } catch (e) {} renderDeRow(); }
function luuDe() { try { localStorage.setItem(DE_KEY, JSON.stringify(tState)); return true; } catch (e) { return false; } }
const deHTML = d => `<div class="bkrow de"><div><b>Đề đang làm dở</b><small>${blockName(d.b)} · đã chọn ${Object.keys(d.pick).length}/${d.N} câu</small></div><span class="row"><button type="button" data-de="bo">Bỏ</button><button type="button" class="pri" data-de="tiep">Làm tiếp</button></span></div>`;
function renderDeRow() { const d = docDe(); $('#deRow').innerHTML = d ? deHTML(d) : ''; }
$('#deRow').addEventListener('click', e => { const b = e.target.closest('[data-de]'); if (!b) return; if (b.dataset.de === 'bo') { tState = null; boDe(); return; } tState = tState || docDe(); rState = null; viewY['kiem-tra'] = 0; location.hash = 'kiem-tra'; });
function mkOpts(correct, pool, key) {
  const seen = new Set([key(correct)]), ds = [];
  for (const x of shuffle(pool.slice())) { const k = key(x); if (!k || seen.has(k)) continue; seen.add(k); ds.push(x); if (ds.length === 3) break; }
  const opts = shuffle([correct, ...ds]); return { opts, ans: opts.indexOf(correct) };
}
const CONFUSE = [['先生', '教師', '医者'], ['会社員', '社員'], ['どこ', 'どちら'], ['あの人', 'あの方'], ['だれ', 'どなた'], ['午前', '朝'], ['休みます', '休み'], ['電車', '地下鉄'], ['電話', '携帯'], ['どうぞよろしくお願いします', 'お世話になります'], ['父', 'お父さん'], ['母', 'お母さん'], ['ご主人', '夫'], ['奥さん', '妻'], ['ちょっと', '少し'], ['わかりました', 'わかります'], ['失礼します', 'そろそろ失礼します'], ['また今度', 'また いらっしゃって ください'], ['ご飯', '昼ご飯'], ['店', '喫茶店', 'コンビニ', '本屋'], ['たくさん', 'いろいろ［な］'], ['思います', '考えます'], ['遅い', 'ゆっくり'], ['交通', '信号'], ['うん', 'そうだね'], ['いいよ', 'うん']];
const confusable = (a, b) => CONFUSE.some(g => g.includes(a) && g.includes(b));
// nghĩa một chữ ("ở") cũng tính: います "có, ở" và 住みます "sống, ở" không được nằm chung một câu
const meanToks = m => norm(m.replace(/\([^)]*\)/g, '')).split(/[,;\/]|\bhoac\b/).map(x => x.replace(/[~…]/g, '').trim()).filter(Boolean);
const meanClash = (a, b) => { const A = meanToks(a), B = meanToks(b); return A.some(x => B.some(y => x === y || y.length > 1 && x.includes(y) || x.length > 1 && y.includes(x))); };
const wordText = w => w.k ? `${esc(w.k)}（${esc(w.r)}）` : esc(w.r);
const wordHTML = w => w.k ? `<span class="jp">${esc(w.k)}</span><small class="jp">${esc(w.r)}</small>` : `<span class="jp">${esc(w.r)}</span>`;
// đáp án sai của câu chữ Hán nên cùng đuôi hiragana với từ được hỏi (行きます → …きます), không thì nhìn đuôi là chọn được.
// Lấy từ cùng đuôi dài nhất trước, thiếu thì đuôi ngắn dần, vẫn thiếu mới lấy như cũ. Lựa chọn trùng nhau do mkOpts bỏ
const boNa = s => s.replace(/［な］/g, '');
function optsDuoi(w, chu, khoa, cu, ...them) {
  const d = (boNa(w.k).match(/[ぁ-ゖ]+$/) || [''])[0], khac = x => x.r !== w.r && x.k !== w.k, ds = [], co = new Set([khoa(w)]);
  const lay = a => { for (const x of shuffle(a.slice())) { if (ds.length === 3) return; if (!co.has(khoa(x))) { co.add(khoa(x)); ds.push(x); } } };
  for (let i = 0; i < d.length; i++) for (const p of [cu, ...them]) lay(p.filter(x => khac(x) && boNa(chu(x)).endsWith(d.slice(i))));
  lay(cu); const opts = shuffle([w, ...ds]); return { opts, ans: opts.indexOf(w) };
}
const TEST_PLAN = { 20: { vocab: 6, listen: 2, read: 4, kanji: 3 }, 40: { vocab: 10, listen: 4, read: 8, kanji: 6 } };
function genTest(b) {
  const [a, z] = BLOCKS[b], N = b === 5 ? 40 : 20, plan = TEST_PLAN[N];
  const ws = W.filter(w => w.l >= a && w.l <= z && !w.dup && !/[～／]/.test(w.r)), qs = [];
  const pool = shuffle(ws.slice());
  const vocabFor = (w, list) => mkOpts(w, list.filter(x => !meanClash(x.m, w.m) && !confusable(x.k || x.r, w.k || w.r)), x => x.k || x.r);
  pool.slice(0, plan.vocab).forEach(w => {
    const { opts, ans } = vocabFor(w, ws);
    qs.push({ kind: 'Từ vựng', l: w.l, q: `Từ nào có nghĩa ${hoiDe(w)}?`, opts: opts.map(wordHTML), ans, exp: `Đáp án: <span class="jp">${wordText(w)}</span> = ${esc(w.m)}` });
  });
  if (canListen()) pool.slice(plan.vocab, plan.vocab + plan.listen).forEach(w => {
    const { opts, ans } = mkOpts(w, ws.filter(x => x.r !== w.r && !meanClash(x.m, w.m) && !confusable(x.k || x.r, w.k || w.r)), x => norm(x.m));
    qs.push({ kind: 'Nghe', l: w.l, q: `Nghe và chọn nghĩa đúng: <button type="button" class="say" data-say="${esc(w.r)}">Nghe</button>`, opts: opts.map(x => esc(hoiNghia(x))), ans, exp: `Đáp án: <span class="jp">${wordText(w)}</span> = ${esc(w.m)}` });
  });
  const used = new Set(qs.map(q => q.exp));
  const kw = ws.filter(w => w.k);
  shuffle(kw.slice()).filter(w => !used.has(`Đáp án: <span class="jp">${wordText(w)}</span> = ${esc(w.m)}`)).slice(0, plan.read).forEach(w => {
    const moiBai = W.filter(x => x.k && !x.dup && !/[～／]/.test(x.r));
    const { opts, ans } = optsDuoi(w, x => x.r, x => x.r, kw.filter(x => x.r !== w.r && x.k !== w.k), moiBai); // 降ります đọc ふります hay おります đều đúng nên không đặt chung một câu
    qs.push({ kind: 'Cách đọc', l: w.l, q: `Cách đọc đúng của <b class="jp big2">${esc(w.k)}</b>${PB_CHU[w.id] ? ` <span class="note">(${esc(PB_CHU[w.id])})</span>` : ''} là?`, opts: opts.map(x => `<span class="jp">${esc(x.r)}</span>`), ans, exp: `<span class="jp">${wordText(w)}</span> = ${esc(w.m)}` });
  });
  const ks = KANJI.filter(k => ws.some(w => w.k.includes(k[0])));
  shuffle(ks.slice()).slice(0, Math.min(plan.kanji, ks.length)).forEach(k => {
    const { opts, ans } = mkOpts(k, KANJI, x => x[1]);
    qs.push({ kind: 'Kanji', l: '', q: `Chữ <b class="jp big2">${k[0]}</b> có âm Hán Việt và nghĩa là?`, opts: opts.map(x => `${esc(x[1])} – ${esc(x[4])}`), ans, exp: `<span class="jp">${k[0]}</span>: ${esc(k[1])} – ${esc(k[4])}; On ${esc(k[2])}, Kun ${esc(k[3])}` });
  });
  const gq = [];
  for (let l = a; l <= z; l++) (QUIZ[l] || []).forEach(q => gq.push([l, q]));
  shuffle(gq).slice(0, N - qs.length).forEach(([l, q]) => {
    const ord = shuffle(q[2].map((_, i) => i));
    qs.push({ kind: 'Ngữ pháp', l, q: `<span class="jp">${ruby(q[0]).replace(/＿＿/g, '<span class="blank">＿＿</span>')}</span>${q[1] ? `<div class="gvi">${esc(q[1])}</div>` : ''}`, opts: ord.map(o => `<span class="jp">${ruby(q[2][o])}</span>`), ans: ord.indexOf(q[3]), exp: ruby(q[4]) });
  });
  return { b, N, qs, pick: {}, done: false };
}
/* ===== Đề thi thử N5 (dạng JLPT) và luyện đọc hiểu ===== */
const MOCK = 6;
const segsOf = s => { const out = []; let i = 0; for (const m of s.matchAll(FURI)) { if (m.index > i) out.push([s.slice(i, m.index), null]); out.push([m[1], m[2]]); i = m.index + m[0].length; } if (i < s.length) out.push([s.slice(i), null]); return out; };
// Câu ví dụ với từ w được gạch chân; show = 'kanji' (ẩn furigana của từ đó) hoặc 'kana' (viết từ đó bằng kana)
function markWord(w, show) {
  const k = w.k.replace(/［な］/g, ''), r = w.r.replace(/［な］/g, ''), sg = segsOf(w.ex);
  let pos = 0; const sp = sg.map(([b, rd]) => { const a = pos; pos += b.length; return [a, pos, b, rd]; });
  const plain = sg.map(x => x[0]).join(''), st = plain.indexOf(k); if (st < 0) return null; const en = st + k.length;
  if (sp.some(([a, z, , rd]) => rd && a < en && z > st && (a < st || z > en))) return null;
  let html = '', done = false;
  for (const [a, z, b, rd] of sp) {
    if (z <= st || a >= en) { html += rd ? `<ruby>${esc(b)}<rt>${esc(rd)}</rt></ruby>` : esc(b); continue; }
    if (a < st) html += esc(b.slice(0, st - a));
    if (!done) { html += `<u class="tgt">${esc(show === 'kana' ? r : k)}</u>`; done = true; }
    if (z > en) html += esc(b.slice(en - a));
  }
  return html;
}
const readQs = R => R.q.map((x, i) => { const ord = shuffle([0, 1, 2, 3]); return { kind: 'Đọc hiểu', l: R.l, q: `${i === 0 ? `<div class="rtext jp">${ruby(R.text)}</div>` : `<details class="rmore"><summary>Xem lại đoạn văn “${esc(R.t)}”</summary><div class="rtext jp">${ruby(R.text)}</div></details>`}<div class="jp">${ruby(x[0])}</div>`, opts: ord.map(o => `<span class="jp">${ruby(x[1][o])}</span>`), ans: ord.indexOf(0), exp: `${ruby(x[2])}<div class="gvi">Dịch đoạn văn: ${esc(R.vi)}</div>` }; });
function starQ(s) {
  const [l, pre, pcs, post, si, vi] = s, ord = shuffle([0, 1, 2, 3]);
  const slots = [0, 1, 2, 3].map(i => `<span class="slot${i === si ? ' star' : ''}">${i === si ? '★' : '＿＿'}</span>`).join(' ');
  return { kind: 'Sắp xếp ★', l, q: `<div class="note">Sắp xếp 4 mảnh thành câu đúng. Mảnh nào nằm ở vị trí ★?</div><span class="jp">${ruby(pre)} ${slots} ${ruby(post)}</span><div class="gvi">${esc(vi)}</div>`, opts: ord.map(o => `<span class="jp">${ruby(pcs[o])}</span>`), ans: ord.indexOf(si), exp: `Câu đúng: <span class="jp">${ruby(pre + ' ' + pcs.join(' ') + ' ' + post)}</span>` };
}
function genMock() {
  const ws = W.filter(w => !w.dup && !/[～／]/.test(w.r) && w.ex), qs = [], kw = shuffle(ws.filter(w => w.k && /[一-鿿]/.test(w.k) && !/\s/.test(w.k) && w.k.replace(/［な］/g, '').length <= 4));
  const tail = w => w.r.endsWith('ます') ? 'v' : /い$/.test(w.k.replace(/［な］/g, '')) && !/［な］/.test(w.k) ? 'i' : 'n', rlen = w => w.r.replace(/［な］/g, '').length;
  // 1. 漢字読み: đọc từ gạch chân
  const rd = []; for (const w of kw) { if (rd.length === 6) break; const h = markWord(w, 'kanji'); if (!h) continue;
    const gan = kw.filter(x => x.r !== w.r && x.k !== w.k && tail(x) === tail(w) && Math.abs(rlen(x) - rlen(w)) <= 1);
    const { opts, ans } = optsDuoi(w, x => x.r, x => boNa(x.r), gan, kw);
    if (opts.length < 4) continue;
    rd.push({ kind: 'Đọc kanji', l: w.l, w, q: `<div class="note">Từ gạch chân đọc thế nào?</div><span class="jp">${h}</span>`, opts: opts.map(x => `<span class="jp">${esc(x.r.replace(/［な］/g, ''))}</span>`), ans, exp: `<span class="jp">${ruby(w.ex)}</span><div class="gvi">${esc(w.vi)}</div>` }); }
  // 2. 表記: chọn cách viết chữ Hán
  const used = new Set(rd.map(q => q.w.id)), hy = [];
  for (const w of kw) { if (hy.length === 4) break; if (used.has(w.id)) continue; const h = markWord(w, 'kana'); if (!h) continue;
    const k = w.k.replace(/［な］/g, ''), pool = kw.filter(x => x.r !== w.r && x.k.replace(/［な］/g, '').length === k.length && tail(x) === tail(w));
    if (pool.length < 3) continue; const { opts, ans } = optsDuoi(w, x => x.k, x => boNa(x.k), pool, kw);
    used.add(w.id); hy.push({ kind: 'Cách viết', l: w.l, q: `<div class="note">Từ gạch chân viết bằng chữ Hán thế nào?</div><span class="jp">${h}</span>`, opts: opts.map(x => `<span class="jp">${esc(x.k.replace(/［な］/g, ''))}</span>`), ans, exp: `<span class="jp">${ruby(w.ex)}</span><div class="gvi">${esc(w.vi)}</div>` }); }
  // 3. Từ vựng (nghĩa)
  const vq = [];
  for (const w of shuffle(ws.slice())) { if (vq.length === 5) break; if (used.has(w.id)) continue; used.add(w.id);
    const { opts, ans } = mkOpts(w, ws.filter(x => !meanClash(x.m, w.m) && !confusable(x.k || x.r, w.k || w.r)), x => x.k || x.r);
    vq.push({ kind: 'Từ vựng', l: w.l, q: `Từ nào có nghĩa ${hoiDe(w)}?`, opts: opts.map(wordHTML), ans, exp: `Đáp án: <span class="jp">${wordText(w)}</span> = ${esc(w.m)}` }); }
  // 4. Ngữ pháp, 5. Sắp xếp ★, 6. Đọc hiểu, 7. Nghe
  const st = shuffle(STAR.slice()).slice(0, 4).map(starQ);
  const rq = shuffle(READ.slice()).slice(0, 2).sort((a, b) => a.l - b.l).flatMap(R => readQs(R));
  const lq = [];
  if (canListen()) {
    shuffle(ws.slice()).filter(w => !used.has(w.id)).slice(0, 3).forEach(w => { used.add(w.id); const { opts, ans } = mkOpts(w, ws.filter(x => x.r !== w.r && !meanClash(x.m, w.m) && !confusable(x.k || x.r, w.k || w.r)), x => norm(x.m));
      lq.push({ kind: 'Nghe', l: w.l, q: `Nghe từ và chọn nghĩa đúng: <button type="button" class="say" data-say="${esc(w.r)}">Nghe</button>`, opts: opts.map(x => esc(hoiNghia(x))), ans, exp: `Đáp án: <span class="jp">${wordText(w)}</span> = ${esc(w.m)}` }); });
    const sv = new Set(); shuffle(ws.slice()).filter(w => !used.has(w.id)).forEach(w => { if (lq.length === 6 || sv.has(w.vi)) return; sv.add(w.vi);
      const { opts, ans } = mkOpts(w, ws.filter(x => x.vi !== w.vi && x.ex !== w.ex), x => x.vi);
      lq.push({ kind: 'Nghe', l: w.l, q: `Nghe câu và chọn nghĩa đúng: <button type="button" class="say" data-say="${esc(readOf(w.ex))}">Nghe câu</button>`, opts: opts.map(x => esc(x.vi)), ans, exp: `<span class="jp">${ruby(w.ex)}</span> = ${esc(w.vi)}` }); });
  }
  const gn = 40 - rd.length - hy.length - vq.length - st.length - rq.length - lq.length, gq = [];
  for (let l = 1; l <= 25; l++) (QUIZ[l] || []).forEach(q => gq.push([l, q]));
  const gg = shuffle(gq).slice(0, gn).map(([l, q]) => { const ord = shuffle(q[2].map((_, i) => i));
    return { kind: 'Ngữ pháp', l, q: `<span class="jp">${ruby(q[0]).replace(/＿＿/g, '<span class="blank">＿＿</span>')}</span>${q[1] ? `<div class="gvi">${esc(q[1])}</div>` : ''}`, opts: ord.map(o => `<span class="jp">${ruby(q[2][o])}</span>`), ans: ord.indexOf(q[3]), exp: ruby(q[4]) }; });
  qs.push(...rd, ...hy, ...vq, ...gg, ...st, ...rq, ...lq);
  return { b: MOCK, N: qs.length, qs, pick: {}, done: false };
}
let rState = null;
function readHTML() {
  const R = READ.find(x => x.id === rState.id);
  return `<div class="ghead"><div><p class="glabel">Luyện đọc hiểu · ${esc(R.kind)} · từ bài ${R.l}</p><h2 class="gtitle">${esc(R.t)}</h2></div><button type="button" id="rBack">Về danh sách</button></div>
    <div class="rtext jp">${ruby(R.text)}</div><div class="row">${canListen() ? `<button type="button" class="say" data-say="${esc(readOf(R.text))}">Nghe đoạn văn</button>` : ''}<button type="button" id="rVi">${rState.vi ? 'Ẩn bản dịch' : 'Xem bản dịch'}</button></div>${rState.vi ? `<p class="gvi">${esc(R.vi)}</p>` : ''}
    ${R.q.map((x, i) => { const p = rState.pick[i], ord = rState.ord[i];
      return `<div class="qz"><div class="qq jp"><span class="gnum">${i + 1}</span><span>${ruby(x[0])}</span></div><div class="qopts">${ord.map(o => `<button type="button" class="qo jp${p !== undefined ? (o === 0 ? ' right' : o === p ? ' wrong' : '') : ''}" data-rq="${i}" data-ro="${o}" ${p !== undefined ? 'disabled' : ''}>${ruby(x[1][o])}</button>`).join('')}</div>${p !== undefined ? `<p class="qexp ${p === 0 ? 'ok' : 'bad'}">${p === 0 ? 'Đúng.' : 'Chưa đúng.'} ${ruby(x[2])}</p>` : ''}</div>`; }).join('')}`;
}
const blockName = i => i === MOCK ? 'Đề thi thử N5 (dạng JLPT)' : i === 5 ? 'Cuối khóa N5 (bài 1–25)' : `Bài ${BLOCKS[i][0]}–${BLOCKS[i][1]}`;
function renderTests() {
  S.tests = S.tests || {};
  if (rState) { $('#tbody').innerHTML = readHTML(); return; }
  if (!tState) {
    const de = docDe();
    $('#tbody').innerHTML = `${de ? deHTML(de) : ''}<p class="note">Mỗi đề trộn ngẫu nhiên từ vựng, ${canListen() ? 'nghe, ' : ''}cách đọc, kanji và ngữ pháp. Mỗi lần làm là một đề mới. Đề 5 bài có 20 câu; đề cuối khóa có 40 câu, nên làm khi đã học xong bài 25.</p>
      <div class="tlist">${BLOCKS.map((_, i) => { const r = S.tests[i], N = i === 5 ? 40 : 20; return `<div class="tcard${i === 5 ? ' final' : ''}"><div><b>${blockName(i)}</b><div class="note">${r ? `Điểm cao nhất ${r.best}/${N} · lần gần nhất ${r.last}/${N}` : `${N} câu · chưa làm`}</div></div><button type="button" class="pri" data-tb="${i}">${r ? 'Làm lại' : 'Làm bài'}</button></div>`; }).join('')}${(() => { const r = S.tests[MOCK]; return `<div class="tcard final"><div><b>${blockName(MOCK)}</b><div class="note">40 câu theo cấu trúc đề JLPT N5: đọc kanji, cách viết, từ vựng, ngữ pháp, sắp xếp câu ★, đọc hiểu${canListen() ? ', nghe' : ''}. ${r ? `Điểm cao nhất ${r.best}/40 · lần gần nhất ${r.last}/40` : 'Chưa làm'}</div></div><button type="button" class="pri" data-tb="${MOCK}">${r ? 'Làm lại' : 'Làm bài'}</button></div>`; })()}</div>
      <h3 class="knh">Luyện đọc hiểu</h3><p class="note">Đoạn văn, tin nhắn, thông báo ngắn như phần ${ruby('読解（どっかい）')} của đề N5. Mỗi bài ghi bài học cần xong trước.</p><div class="tlist">${READ.map(R => { const d = (S.reads || {})[R.id]; return `<div class="tcard"><div><b>${esc(R.t)}</b><div class="note">${esc(R.kind)} · từ bài ${R.l} · ${R.q.length} câu${d ? ` · đã làm, đúng ${d}/${R.q.length}` : ''}</div></div><button type="button" data-rd="${R.id}">${d ? 'Đọc lại' : 'Đọc'}</button></div>`; }).join('')}</div>`;
    return;
  }
  const T = tState, N = T.N;
  const ok = T.done ? T.qs.filter((q, i) => T.pick[i] === q.ans).length : 0, pct = ok / N;
  $('#tbody').innerHTML = `<div class="ghead"><div><p class="glabel">Kiểm tra tổng hợp</p><h2 class="gtitle">${blockName(T.b)}</h2></div><button type="button" id="tBack">Về danh sách</button></div>
    ${T.done ? `<div class="tscore ${pct >= 0.8 ? 'ok' : ''}"><b>${ok}/${N}</b> ${pct >= 0.8 ? 'Rất tốt! Có thể học tiếp.' : pct >= 0.6 ? 'Khá. Xem lại các câu sai bên dưới rồi làm lại.' : 'Cần ôn lại. Xem các câu sai, ôn từ vựng và ngữ pháp của các bài này.'}</div>${breakdown(T)}` : ''}
    ${T.qs.map((q, i) => { const p = T.pick[i], right = p === q.ans;
      return `<div class="qz tq${T.done ? (right ? ' isok' : ' isbad') : ''}"><div class="tk"><span class="gnum">${i + 1}</span> ${q.kind}${q.l ? ` · Bài ${q.l}` : ''}</div><div class="qq">${q.q}</div>
      <div class="qopts">${q.opts.map((o, j) => `<button type="button" class="qo topt${p === j ? ' sel' : ''}${T.done ? (j === q.ans ? ' right' : p === j ? ' wrong' : '') : ''}" data-tq="${i}" data-to="${j}" ${T.done ? 'disabled' : ''}>${o}</button>`).join('')}</div>
      ${T.done && !right ? `<p class="qexp bad">${p === undefined ? 'Chưa trả lời.' : 'Chưa đúng.'} ${q.exp}</p>` : ''}</div>`; }).join('')}
    ${T.done ? '<div class="row"><button type="button" class="pri" id="tAgain">Làm đề mới</button></div>' : `<div class="nop"><span><b id="tDem">${Object.keys(T.pick).length}/${N}</b> câu đã chọn<small id="tWarn" role="status"></small></span><button type="button" class="pri" id="tSubmit">Nộp bài</button></div>`}`;
}
function breakdown(T) {
  const g = {};
  T.qs.forEach((q, i) => { g[q.kind] = g[q.kind] || [0, 0]; g[q.kind][1]++; if (T.pick[i] === q.ans) g[q.kind][0]++; });
  return `<div class="tbd">${Object.entries(g).map(([k, [o, n]]) => `<span><b>${k}</b> ${o}/${n}</span>`).join('')}</div>`;
}
$('#tbody').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.say !== undefined) { speak(b.dataset.say); return; }
  if (b.dataset.rd !== undefined) { const R = READ.find(x => x.id === b.dataset.rd); rState = { id: R.id, pick: {}, ord: R.q.map(() => shuffle([0, 1, 2, 3])), vi: false }; renderTests(); window.scrollTo(0, 0); return; }
  if (b.id === 'rBack') { rState = null; renderTests(); return; }
  if (b.id === 'rVi') { rState.vi = !rState.vi; const y = window.scrollY; renderTests(); window.scrollTo(0, y); return; }
  if (b.dataset.rq !== undefined && rState) { const i = +b.dataset.rq; rState.pick[i] = +b.dataset.ro; const R = READ.find(x => x.id === rState.id);
    if (Object.keys(rState.pick).length === R.q.length) { S.reads = S.reads || {}; S.reads[R.id] = R.q.filter((_, j) => rState.pick[j] === 0).length; save(); }
    const y = window.scrollY; renderTests(); window.scrollTo(0, y); return; }
  if (b.dataset.de) { if (b.dataset.de === 'bo') boDe(); else tState = docDe(); renderTests(); window.scrollTo(0, 0); return; }
  if (b.dataset.tb !== undefined) { if (docDe() && !b.dataset.confirm) { b.dataset.confirm = '1'; const cu = b.textContent; b.textContent = 'Bỏ đề làm dở?'; setTimeout(() => { if (b.isConnected) { delete b.dataset.confirm; b.textContent = cu; } }, 4000); return; } boDe(); const n = +b.dataset.tb; tState = n === MOCK ? genMock() : genTest(n); renderTests(); window.scrollTo(0, 0); return; }
  if (b.id === 'tBack') { if (!tState.done && Object.keys(tState.pick).length && !b.dataset.confirm) { b.dataset.confirm = '1'; b.textContent = 'Bỏ bài đang làm?'; setTimeout(() => { if (b.isConnected) { delete b.dataset.confirm; b.textContent = 'Về danh sách'; } }, 4000); return; } if (!tState.done) boDe(); tState = null; renderTests(); window.scrollTo(0, 0); return; }
  if (b.id === 'tAgain') { tState = tState.b === MOCK ? genMock() : genTest(tState.b); renderTests(); window.scrollTo(0, 0); return; }
  if (b.dataset.tq !== undefined && tState && !tState.done) { tState.pick[+b.dataset.tq] = +b.dataset.to; b.parentNode.querySelectorAll('.topt').forEach(x => x.classList.toggle('sel', x === b)); $('#tDem').textContent = Object.keys(tState.pick).length + '/' + tState.N; $('#tWarn').textContent = luuDe() ? '' : 'Máy đầy bộ nhớ: đóng app sẽ mất bài này'; const s = $('#tSubmit'); delete s.dataset.confirm; s.textContent = 'Nộp bài'; return; }
  if (b.id === 'tSubmit') {
    const left = tState.N - Object.keys(tState.pick).length;
    if (left > 0 && !b.dataset.confirm) { b.dataset.confirm = '1'; b.textContent = 'Vẫn nộp bài'; const ch = tState.qs.map((_, i) => i).filter(i => tState.pick[i] === undefined); $('#tWarn').textContent = `Chưa chọn câu ${ch.slice(0, 6).map(i => i + 1).join(', ')}${ch.length > 6 ? '…' : ''}`; document.querySelectorAll('.tq')[ch[0]].scrollIntoView({ block: 'center', behavior: RM.matches ? 'auto' : 'smooth' }); return; }
    tState.done = true; boDe();
    const ok = tState.qs.filter((q, i) => tState.pick[i] === q.ans).length;
    S.tests = S.tests || {}; const r = S.tests[tState.b] || { best: 0 };
    S.tests[tState.b] = { best: Math.max(r.best, ok), last: ok }; S.days[today()] = (S.days[today()] || 0) + 1; save();
    renderTests(); window.scrollTo(0, 0);
  }
});

/* ===== Nghe liền cả đoạn hội thoại ===== */
// Giọng theo vai: nam/nữ theo nhân vật; hai người cùng giới thì người thứ hai đổi cao độ một chút
function spkVoice(sp, sps) {
  const g = SPK_GENDER[sp] || 'f', same = (sps || []).filter(x => (SPK_GENDER[x] || 'f') === g).sort((a, b) => (b === 'ナム') - (a === 'ナム')), k = same.indexOf(sp);
  return { g, pitch: k > 0 ? (g === 'm' ? 1.15 : 0.9) : 1 };
}
let kPlaying = false, kRun = 0;
function stopKaiwa() {
  if (kPlaying) auStop();
  kPlaying = false; kRun++;
  document.querySelectorAll('.kl.playing').forEach(x => x.classList.remove('playing'));
  const n = document.getElementById('kPlayNote'); if (n) n.textContent = '';
}
async function playKaiwa() {
  podStop(); stopKaiwa(); if (!canListen()) return;
  auUnlock();
  const K = LESSONS.find(x => x.l === gL).k, sps = K.s.map(x => x[0]), my = ++kRun; kPlaying = true;
  const note = t => { const n = document.getElementById('kPlayNote'); if (n) n.textContent = t; };
  if (AU.speaking || (hasTTS && speechSynthesis.speaking)) { auStop(); await auWait(150); }
  for (let i = 0; i < K.lines.length; i++) {
    if (!kPlaying || my !== kRun) return;
    document.querySelectorAll('.kl.playing').forEach(x => x.classList.remove('playing'));
    const [sp, jp] = K.lines[i], el = document.querySelector(`.kl[data-line="${i}"]`);
    if (el) { el.classList.add('playing'); el.scrollIntoView({ block: 'nearest' }); }
    note(`Câu ${i + 1}/${K.lines.length}`);
    await auSay(jp, spkVoice(sp, sps));
    if (!kPlaying || my !== kRun) return;
    await auWait(500);
  }
  if (my !== kRun) return;
  kPlaying = false; document.querySelectorAll('.kl.playing').forEach(x => x.classList.remove('playing')); note('Hết đoạn hội thoại.');
}

/* ===== Nói thử: nhận giọng nói (dictation) và so với câu mẫu ===== */
let dict = null, dictCb = null, micBtn = null;
(async () => {
  try {
    dict = webDict();
    if (!dict) return;
    dict.onPartial(({ text }) => dictCb && dictCb('partial', text));
    dict.onFinal(({ text }) => dictCb && dictCb('final', text));
    dict.onState(({ state, reason }) => dictCb && dictCb('state', state, reason));
    document.body.classList.add('can-dict');
  } catch (e) { dict = null; }
})();
// Nhận giọng nói có sẵn của trình duyệt (cần mạng)
function webDict() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return null;
  const cb = { p: [], f: [], s: [] }; let r = null;
  return {
    onPartial: f => cb.p.push(f), onFinal: f => cb.f.push(f), onState: f => cb.s.push(f),
    start() {
      return new Promise((ok, no) => {
        r = new SR(); r.lang = 'ja-JP'; r.interimResults = true; r.continuous = true; let started = false;
        r.onstart = () => { started = true; ok(); };
        r.onresult = e => { let live = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) cb.f.forEach(f => f({ text: t })); else live += t; } cb.p.forEach(f => f({ text: live })); };
        r.onerror = e => { if (!started) no({ code: e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'not-granted' : e.error }); };
        r.onend = () => { if (started) cb.s.forEach(f => f({ state: 'idle' })); };
        try { r.start(); } catch (e) { no(e); }
      });
    },
    stop() { try { r && r.stop(); } catch (e) {} return Promise.resolve(); }
  };
}
const sayKey = s => hira(nuaGoc(s)).replace(/[\s、。！？!?「」『』…・,.\-ー〜～]/g, '');
function lcs(a, b) { const m = a.length, n = b.length; if (!m || !n) return 0; let prev = new Array(n + 1).fill(0); for (let i = 1; i <= m; i++) { const cur = [0]; for (let j = 1; j <= n; j++) cur[j] = a[i - 1] === b[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]); prev = cur; } return prev[n]; }
function sayScore(target, heard) {
  const h = sayKey(heard); if (!h) return 0;
  return Math.max(...[target.replace(FURI, '$1'), target.replace(FURI, '$2')].map(f => { const t = sayKey(f); return t ? 2 * lcs(t, h) / (t.length + h.length) : 0; }));
}
function micStart(target, out, btn, onScore) {
  if (!dict) { if (out) out.textContent = 'Trình duyệt này chưa hỗ trợ nhận giọng nói.'; return; }
  if (dictCb && micBtn === btn) { dict.stop().catch(() => {}); return; }
  if (dictCb) { try { dict.stop(); } catch (e) {} }
  let heard = '', live = ''; micBtn = btn;
  document.querySelectorAll('.mic.rec').forEach(x => x.classList.remove('rec')); btn.classList.add('rec');
  out.className = 'micout'; out.textContent = 'Đang nghe… nói xong bấm lại nút để dừng.';
  dictCb = (type, a) => {
    if (type === 'partial') { live = a; out.textContent = 'Đang nghe: ' + heard + live; }
    else if (type === 'final') { heard += a; live = ''; out.textContent = 'Đang nghe: ' + heard; }
    else if (type === 'state' && a === 'idle') {
      dictCb = null; micBtn = null; btn.classList.remove('rec');
      const said = (heard + live).trim();
      if (!said) { out.textContent = 'Chưa nghe được gì. Bấm "Nói thử" rồi nói rõ hơn.'; return; }
      const p = Math.round(sayScore(target, said) * 100);
      out.className = 'micout ' + (p >= 85 ? 'ok' : p >= 60 ? 'mid' : 'bad');
      out.textContent = `Máy nghe được: “${said}” · Khớp ${p}% · ${p >= 85 ? 'Tốt lắm!' : p >= 60 ? 'Gần đúng, thử nói lại chậm và rõ hơn.' : 'Chưa khớp, nghe mẫu rồi thử lại.'}`;
      if (onScore) onScore(p);
    }
  };
  dict.start().catch(e => { dictCb = null; micBtn = null; btn.classList.remove('rec'); out.textContent = /grant/i.test(String(e && (e.code || e.message || e))) ? 'Chưa được cấp quyền micro.' : 'Không bật được micro. Thử lại sau.'; });
}
/* ===== Tab Nghe: nghe sâu (Effortless English) – truyện hỏi–đáp, đổi góc nhìn, nghe liền ===== */
const DEEP_GOAL = 7;
const povVoice = St => /Nam|Tanaka|Kenta/.test(St.pov.t) && !/Sato/.test(St.pov.t) ? { g: 'm', pitch: 1 } : { g: 'f', pitch: 1 };
const storyAsk = St => { const ssp = [...new Set(St.lines.map(x => x[3]).filter(Boolean))]; return St.asker ? spkVoice(St.asker, ssp) : { g: 'f', pitch: 1 }; };
const deepDays = l => ((S.deep || {})[l] || []);
function deepLesson() { const mx = Math.min(Math.max(1, S.settings.maxL || 1), STORY.length), tu = Math.min(Math.max(1, (S.vao?.l || 1) - 1), mx); for (let l = tu; l <= mx; l++) if (deepDays(l).length < DEEP_GOAL) return l; for (let l = 1; l < tu; l++) if (deepDays(l).length < DEEP_GOAL) return l; return mx; }
function deepMark(l) { S.deep = S.deep || {}; const d = deepDays(l), t = today(); if (!d.includes(t)) S.deep[l] = [...d, t]; S.days[t] = (S.days[t] || 0) + 1; save(); if (planOn) planDone('deep'); }
const deepToday = () => Object.values(S.deep || {}).some(a => a.includes(today()));
const podOpt = () => Object.assign({ story: true, qa: true, pov: true, kaiwa: true, ex: false, rep: 1, wait: 5, show: true }, S.settings.pod || {});
let nL = null, P = null, nReveal = new Set();
function podItems(l, o) {
  const St = STORY.find(x => x.l === l), L = LESSONS.find(x => x.l === l), it = [];
  const add = (sec, jp, vi, wait, v, kind, sp) => it.push({ sec, jp, vi, wait, v: v || { g: 'f', pitch: 1 }, kind: kind || 'line', sp });
  for (let r = 1; r <= o.rep; r++) {
    const tag = o.rep > 1 ? ` (lần ${r}/${o.rep})` : '';
    const ssp = [...new Set(St.lines.map(x => x[3]).filter(Boolean))], lv = sp => sp ? spkVoice(sp, ssp) : { g: 'f', pitch: 1 };
    const askV = St.asker ? spkVoice(St.asker, ssp) : { g: 'f', pitch: 1 }, ansV = spkVoice('ナム', ssp);
    if (o.story) St.lines.forEach(([jp, vi, , sp]) => add('Truyện' + tag, jp, vi, sp ? 450 : 650, lv(sp), 'line', sp));
    if (o.qa) St.lines.forEach(([jp, vi, qa, sp]) => { if (!qa.length) return; add('Hỏi – đáp' + tag, jp, vi, 600, lv(sp), 'line', sp); qa.forEach(([q, a, qv]) => { add('Hỏi – đáp' + tag, q, qv, Math.max(o.wait * 1000, readOf(a).length * 150), askV, 'q'); add('Hỏi – đáp' + tag, a, '', 900, ansV, 'a'); }); });
    if (o.pov) St.pov.lines.forEach(([jp, vi]) => add('Góc nhìn khác: ' + St.pov.t + tag, jp, vi, 650, povVoice(St)));
    if (o.kaiwa && L) { const sps = L.k.s.map(x => x[0]); L.k.lines.forEach(([sp, jp, vi]) => add('Hội thoại' + tag, jp, vi, 450, spkVoice(sp, sps), 'line', sp)); }
    if (o.ex) W.filter(w => w.l === l).forEach(w => add('Câu ví dụ' + tag, w.ex, w.vi, 900));
  }
  return it;
}
function podNew(l) { const o = podOpt(); if (P && P.cont) { try { URL.revokeObjectURL(P.cont.url); } catch (e) {} } P = { l, o, items: podItems(l, o), i: 0, run: 0, playing: false, phase: '', done: false, cont: null }; bundle('L' + l).catch(() => {}); }
function podStop() { if (!P) return; P.run++; if (P.cont) { try { player().pause(); } catch (e) {} } else if (P.playing) auStop(); P.playing = false; P.phase = ''; auKeep(false); wakeOff(); podUI(); }
// Nghe liền dạng một file liền mạch: ghép các câu thu sẵn và khoảng lặng thành một file, phát được khi khóa màn hình
async function podBuild() {
  if (!CLIPS['_sil']) return null;
  const parts = [], tl = []; let t = 0; const sil = CLIPS['_sil'], silS = sil[3] / 1000;
  for (const it of P.items) { const c = findClip(it.jp, it.v); if (!c) return null; const n = Math.max(1, Math.round(it.wait / 1000 / silS)); tl.push({ s: t, e: t + c[3] / 1000, end: t + c[3] / 1000 + n * silS }); t = tl[tl.length - 1].end; parts.push(c); for (let k = 0; k < n; k++) parts.push(sil); }
  const bufs = {}; await Promise.all([...new Set(parts.map(c => c[0]))].map(async id => { bufs[id] = await bundle(id); }));
  return { url: URL.createObjectURL(new Blob(parts.map(c => bufs[c[0]].slice(c[1], c[1] + c[2])), { type: 'audio/mpeg' })), tl };
}
function podTick() {
  if (!P || !P.cont) return; const a = player(), t = a.currentTime, tl = P.cont.tl;
  let i = P.i; while (i < tl.length - 1 && t >= tl[i].end) i++; while (i > 0 && t < tl[i].s) i--;
  const ph = t < tl[i].e ? 'say' : (P.items[i].kind === 'q' ? 'answer' : 'gap');
  if (i !== P.i || ph !== P.phase) { P.i = i; P.phase = ph; podUI(); }
}
async function podRun() {
  if (!P || !canListen()) return;
  stopKaiwa(); const my = ++P.run; P.playing = true; P.done = false;
  auUnlock(); auKeep(true); wakeOn(); podUI();
  if (!P.cont) { try { P.cont = await podBuild(); } catch (e) { P.cont = null; } }
  if (my !== P.run) return;
  if (P.cont) {
    auKeep(false); const a = player(); if (AU.stopCur) { const f = AU.stopCur; AU.stopCur = null; f(); }
    if (a.src !== P.cont.url) a.src = P.cont.url;
    const go = () => { try { a.currentTime = P.cont.tl[P.i].s; } catch (e) {} };
    if (a.readyState >= 1) go(); else a.addEventListener('loadedmetadata', go, { once: true });
    a.playbackRate = +S.settings.rate || 1; try { a.preservesPitch = true; } catch (e) {}
    a.ontimeupdate = podTick; a.onerror = null;
    a.onended = () => { if (!P || my !== P.run) return; P.playing = false; P.done = true; P.phase = ''; wakeOff(); if (P.o.story || P.o.qa) deepMark(P.l); if (!$('#v-nghe').classList.contains('hide')) renderListen(); else podUI(); };
    try { if ('mediaSession' in navigator) { const St = STORY.find(x => x.l === P.l); navigator.mediaSession.metadata = new MediaMetadata({ title: `Bài ${P.l}: ${St.t}`, artist: 'Sổ từ N5 · Nghe sâu' }); navigator.mediaSession.setActionHandler('pause', () => podStop()); navigator.mediaSession.setActionHandler('play', () => podRun()); } } catch (e) {}
    const p = a.play(); if (p && p.catch) p.catch(e => { auLog('Không phát được: ' + (e.name || '') + '. Bấm Phát lần nữa.'); P.playing = false; podUI(); });
    return;
  }
  // thiếu file âm thanh: đọc từng câu, câu nào không có thì máy tự đọc
  if (AU.speaking || (hasTTS && speechSynthesis.speaking)) { auStop(); await auWait(150); }
  while (P.i < P.items.length) {
    if (my !== P.run) return;
    const it = P.items[P.i]; P.phase = 'say'; podUI();
    await auSay(it.jp, it.v);
    if (my !== P.run) return;
    P.phase = it.kind === 'q' ? 'answer' : 'gap'; podUI();
    await auWait(it.wait);
    if (my !== P.run) return;
    P.i++;
  }
  P.playing = false; P.done = true; P.phase = ''; P.i = P.items.length - 1; auKeep(false); wakeOff();
  if (P.o.story || P.o.qa) deepMark(P.l);
  if (!$('#v-nghe').classList.contains('hide')) renderListen(); else podUI();
}
function podUI() {
  miniUI();
  const box = document.getElementById('nNow'); if (!box || !P) return;
  const it = P.items[P.i], o = P.o, show = o.show;
  box.innerHTML = !it ? '<p class="note">Chưa chọn phần nào để nghe.</p>' : `<div class="nsec">${esc(it.sec)} · ${P.i + 1}/${P.items.length}</div>
    <div class="njp jp${show ? '' : ' blur'}">${it.kind === 'q' ? '<span class="qmark">Hỏi</span> ' : it.kind === 'a' ? '<span class="amark">Đáp</span> ' : it.sp ? `<b class="nsp">${ruby(SPK[it.sp] || it.sp)}：</b>` : ''}${ruby(it.jp)}</div>
    ${show && it.vi ? `<div class="gvi">${esc(it.vi)}</div>` : ''}
    <div class="nstate">${P.done ? 'Đã nghe hết. Hôm nay được tính 1 ngày nghe sâu cho bài này.' + (planOn && planNext() ? `<div class="pnext">${planNextBtn()}</div>` : '') : !P.playing ? 'Đang dừng. Bấm Phát để nghe tiếp từ câu này.' : P.phase === 'answer' ? 'Đến lượt bạn: trả lời thật nhanh, nói thành tiếng…' : P.phase === 'say' ? 'Đang đọc…' : '…'}</div>`;
  const b = document.getElementById('nPlay'); if (b) b.textContent = P.playing ? 'Tạm dừng' : (P.done ? 'Nghe lại từ đầu' : 'Phát');
}
function renderDeep() {
  const l = deepLesson(), d = deepDays(nL);
  $('#nDeep').innerHTML = `<div class="ndeep the-mau" style="--mau:${Tranh.mauTheo.cam}"><div><b>Bài ${nL}: ${esc(STORY.find(x => x.l === nL).t)}</b>
    <div class="note">Đã nghe ${Math.min(d.length, DEEP_GOAL)}/${DEEP_GOAL} ngày · Hôm nay ${d.includes(today()) ? 'đã nghe ✓' : 'chưa nghe'}</div>
    <div class="dots">${Array.from({ length: DEEP_GOAL }, (_, i) => `<i class="${i < d.length ? 'on' : ''}"></i>`).join('')}</div>
    ${nL !== l ? `<button type="button" class="sm" data-nl="${l}">Về bài đang học: ${l}</button>` : ''}</div></div>`;
}
function storyHTML(l) {
  const St = STORY.find(x => x.l === l), o = podOpt(), hid = !o.show;
  const tx = (id, h) => hid && !nReveal.has(id) ? `<button type="button" class="reveal sm" data-rv="${id}">Hiện chữ</button>` : h;
  return `<h3 class="knh">Truyện hỏi–đáp: ${esc(St.t)}</h3>${St.role ? `<p class="note"><b>${esc(St.role)}</b></p>` : ''}
    <p class="note">Nghe từng câu kể, rồi trả lời các câu hỏi bằng giọng nói. Câu trả lời mẫu chỉ để đối chiếu; trả lời ngắn (chỉ ý chính) cũng được.</p>
    ${St.lines.map(([jp, vi, qa, sp], i) => `<div class="sline${sp ? ' sdlg' : ''}"><div class="sl"><button type="button" class="say sm" data-say="${esc(readOf(jp))}" data-sp="${sp || ''}">Nghe</button> ${sp ? `<b class="nsp jp">${ruby(SPK[sp] || sp)}：</b>` : ''}<span class="jp">${tx('l' + i, ruby(jp))}</span></div>${o.show ? `<div class="gvi">${esc(vi)}</div>` : ''}
      ${qa.map(([q, a, qv], j) => { const id = `${i}-${j}`, open = nReveal.has('a' + id); return `<div class="sqa"><div><button type="button" class="say sm" data-say="${esc(readOf(q))}" data-g="${storyAsk(St).g}" data-p="${storyAsk(St).pitch}">Hỏi</button> <span class="jp">${tx('q' + id, ruby(q))}</span>${o.show ? ` <small class="gvi">${esc(qv)}</small>` : ''}</div>
        <div class="row"><button type="button" class="mic sm" data-sqm="${id}">Trả lời</button><button type="button" class="sm" data-ans="${id}">${open ? 'Ẩn đáp án' : 'Đáp án'}</button></div>
        ${open ? `<div class="sans jp">${ruby(a)} <button type="button" class="say sm" data-say="${esc(readOf(a))}" data-v="m">Nghe</button></div>` : ''}<div class="micout" id="sqo-${id}"></div></div>`; }).join('')}</div>`).join('')}
    <h3 class="knh">Góc nhìn khác: ${esc(St.pov.t)}</h3><p class="note">${ruby(St.pov.note)}</p>
    ${St.pov.lines.map(([jp, vi], i) => `<div class="sline"><div class="sl"><button type="button" class="say sm" data-say="${esc(readOf(jp))}" data-g="${povVoice(St).g}" data-p="1">Nghe</button> <span class="jp">${tx('p' + i, ruby(jp))}</span></div>${o.show ? `<div class="gvi">${esc(vi)}</div>` : ''}</div>`).join('')}`;
}
function renderListen() {
  if (nL === null) nL = deepLesson();
  if (!P || P.l !== nL) { if (P) podStop(); podNew(nL); }
  const o = podOpt(), chk = (k, t) => `<label class="ck"><input type="checkbox" data-po="${k}" ${o[k] ? 'checked' : ''}> ${t}</label>`;
  $('#nbody').innerHTML = `<div id="nDeep"></div>
    <div class="npod"><div id="nNow" class="nnow"></div>
      <div class="ndk"><button type="button" id="nPrev">Câu trước</button><button type="button" class="pri" id="nPlay">Phát</button><button type="button" id="nNext">Câu sau</button></div></div>
    <div class="ngap"><details class="ntc" id="nChon"><summary>Chọn bài khác</summary>
      <div class="nbai" id="nchips">${STORY.map(s => { const n = deepDays(s.l).length; return `<button type="button" class="chip" data-nl="${s.l}" aria-pressed="${s.l === nL}">Bài ${s.l}${n ? ` · ${Math.min(n, DEEP_GOAL)}/${DEEP_GOAL}` : ''}</button>`; }).join('')}</div></details>
    <details class="ntc" id="nCach"><summary>Cách học</summary><p class="note">Mỗi ngày nghe liền một lượt (truyện → hỏi–đáp → góc nhìn khác → hội thoại). Nghe cùng một bài đủ ${DEEP_GOAL} ngày rồi mới chuyển bài mới. Ở phần hỏi–đáp, đừng nhắc lại câu hỏi: trả lời thật nhanh, nói thành tiếng.</p></details>
    <details class="ntc" id="nTc"><summary>Tùy chỉnh phần nghe</summary>
      <div class="ckrow">${chk('story', 'Truyện')}${chk('qa', 'Hỏi – đáp')}${chk('pov', 'Góc nhìn khác')}${chk('kaiwa', 'Hội thoại')}${chk('ex', 'Câu ví dụ của bài')}${chk('show', 'Hiện chữ')}</div>
      <div class="setup"><div><label for="nRep">Lặp lại</label><select id="nRep">${[1, 2, 3].map(n => `<option value="${n}" ${o.rep === n ? 'selected' : ''}>${n} lượt</option>`).join('')}</select></div>
        <div><label for="nWait">Thời gian trả lời</label><select id="nWait">${[3, 5, 8].map(n => `<option value="${n}" ${o.wait === n ? 'selected' : ''}>${n} giây</option>`).join('')}</select></div>
        <div><label for="nRate">Tốc độ đọc (cả thẻ từ)</label><select id="nRate">${[0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.5].map(r => `<option value="${r}" ${+S.settings.rate === r ? 'selected' : ''}>${r}×${r === 1 ? ' (thường)' : ''}</option>`).join('')}</select></div></div>
      <div class="row"><button type="button" id="nStop">Về đầu</button></div>
      <p class="note">Vẫn phát khi máy ở chế độ Im lặng và khi khóa màn hình. Không nghe thấy tiếng thì mở “Kiểm tra âm thanh” ở cuối trang.</p></details></div>
    <div class="gbar"><div><b>Nghe chép &amp; nói theo · bài ${nL}</b> <span class="note">· nghe câu thật → gõ lại → nói theo, app chấm từng câu</span></div><button type="button" class="pri" data-tks="${nL}">Luyện 8 câu</button></div>
    <div id="nStory">${storyHTML(nL)}</div>
    <h3 class="knh">Nghe tiếng Nhật thật (người bản xứ)</h3><ul class="kn">${INPUT_LINKS.map(([t, u, d]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a> — ${esc(d)}</li>`).join('')}</ul>
    <details class="naudio" id="nAudio"><summary>Kiểm tra âm thanh (nếu điện thoại không có tiếng)</summary><div id="auBox"></div></details>
    <p class="note nguon">Giọng đọc: ElevenLabs và VOICEVOX.</p>`;
  renderDeep(); podUI(); renderAudioBox();
}
function renderAudioBox() {
  const el = document.getElementById('auBox'); if (!el) return;
  const yes = b => b ? 'có' : 'không';
  el.innerHTML = `<dl class="audl"><dt>Đọc thành tiếng</dt><dd>${hasTTS ? 'có' : 'không hỗ trợ'}</dd>
    <dt>Giọng dự phòng của máy</dt><dd>${jaList.length ? jaList.map(v => `${esc(v.name)} (${{ f: 'nữ', m: 'nam' }[vGender(v)] || 'chưa rõ'})`).join(', ') : voiceCount ? `không thấy trong ${voiceCount} giọng của máy` : 'máy chưa trả danh sách giọng (vẫn thử đọc được)'}</dd>
    <dt>Khi thiếu file sẽ đọc bằng</dt><dd>nữ: ${esc((voiceFor('f').voice || {}).name || 'mặc định')} · nam: ${esc((voiceFor('m').voice || {}).name || 'mặc định')}${voiceFor('m').pitch !== 1 ? ' (đổi cao độ)' : ''}</dd>
    <dt>Chế độ phát khi máy Im lặng</dt><dd>${'audioSession' in navigator ? 'có (iPhone iOS 17 trở lên)' : 'không'}</dd>
    <dt>Giữ màn hình sáng</dt><dd>${yes('wakeLock' in navigator)}</dd>
    <dt>Số câu đã bắt đầu / đọc xong</dt><dd>${AU.started} / ${AU.ended}${AU.lastErr ? ` · lỗi gần nhất: ${esc(AU.lastErr)}` : ''}</dd></dl>
    <div class="row"><button type="button" class="pri" id="auTest">Phát thử</button><span class="note" id="auRes"></span></div>
    <pre class="aulog" id="auLog">${esc(AU.log.join('\n'))}</pre>
    <p class="note"><b>Nếu không có tiếng trên iPhone:</b> 1) Tắt chế độ Im lặng (gạt nút bên hông hoặc nút Tác vụ) và tăng âm lượng. 2) Cài giọng Nhật: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Nhật → tải một giọng nữ (ví dụ Kyoko) và một giọng nam (ví dụ Otoya). 3) Tải lại trang rồi bấm Phát thử. <b>Android:</b> Cài đặt → Hệ thống → Ngôn ngữ → Đầu ra chuyển văn bản thành giọng nói → Công cụ của Google → cài dữ liệu giọng tiếng Nhật.</p>`;
}
$('#nbody').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.say !== undefined) { const sp = b.dataset.sp; speak(b.dataset.say, sp ? spkVoice(sp, [...new Set(STORY.find(x => x.l === nL).lines.map(x => x[3]).filter(Boolean))]) : b.dataset.g ? { g: b.dataset.g, pitch: +b.dataset.p || 1 } : b.dataset.v === 'm' ? { g: 'm' } : undefined); return; }
  if (b.dataset.tks) { tkStart(+b.dataset.tks, { n: 8 }); return; }
  if (b.dataset.nl) { nL = +b.dataset.nl; nReveal = new Set(); renderListen(); scrollTo({ top: 0, behavior: 'instant' }); return; }
  if (b.dataset.rv) { nReveal.add(b.dataset.rv); $('#nStory').innerHTML = storyHTML(nL); return; }
  if (b.dataset.ans) { const k = 'a' + b.dataset.ans; if (nReveal.has(k)) nReveal.delete(k); else { nReveal.add(k); const [i, j] = b.dataset.ans.split('-').map(Number); speak(STORY.find(x => x.l === nL).lines[i][2][j][1], { g: 'm' }); } $('#nStory').innerHTML = storyHTML(nL); return; }
  if (b.dataset.sqm) { const [i, j] = b.dataset.sqm.split('-').map(Number); micStart(STORY.find(x => x.l === nL).lines[i][2][j][1], document.getElementById('sqo-' + b.dataset.sqm), b); return; }
  if (b.id === 'nPlay') { if (P.playing) podStop(); else { if (P.done) { P.i = 0; P.done = false; } podRun(); } return; }
  if (b.id === 'nNext' || b.id === 'nPrev') { const ni = Math.max(0, Math.min(P.items.length - 1, P.i + (b.id === 'nNext' ? 1 : -1))); if (P.cont && P.playing) { P.i = ni; try { player().currentTime = P.cont.tl[ni].s; } catch (e) {} podUI(); return; } const was = P.playing; podStop(); P.done = false; P.i = ni; if (was) podRun(); else podUI(); return; }
  if (b.id === 'nStop') { podStop(); P.i = 0; P.done = false; if (P.cont) { try { player().currentTime = 0; } catch (e) {} } podUI(); return; }
  if (b.id === 'auTest') {
    const s0 = AU.started, e0 = AU.ended; $('#auRes').textContent = 'Đang phát thử…';
    speak('こんにちは。これは テストです。');
    setTimeout(() => { const st = AU.started > s0, en = AU.ended > e0; $('#auRes').textContent = en ? 'Máy báo đã đọc xong. Nếu vẫn không nghe thấy: kiểm tra chế độ Im lặng và âm lượng.' : st ? 'Máy đã bắt đầu đọc nhưng chưa báo xong.' : 'Máy chưa phát được. Xem hướng dẫn bên dưới.'; renderAudioBoxStats(); }, 4500);
    return;
  }
});
function renderAudioBoxStats() { const r = $('#auRes') ? $('#auRes').textContent : ''; renderAudioBox(); if ($('#auRes')) $('#auRes').textContent = r; }
$('#nbody').addEventListener('change', e => {
  const t = e.target, o = podOpt();
  if (t.dataset.po) o[t.dataset.po] = t.checked;
  else if (t.id === 'nRep') o.rep = +t.value; else if (t.id === 'nWait') o.wait = +t.value;
  else if (t.id === 'nRate') { S.settings.rate = +t.value; try { player().playbackRate = S.settings.rate; } catch (e) {} doiCai('rate'); save(); return; }
  else return;
  S.settings.pod = o; doiCai('pod'); save();
  const keep = P ? P.i : 0; podStop(); podNew(nL); P.i = Math.min(keep, Math.max(0, P.items.length - 1));
  if (t.dataset.po === 'show') { $('#nStory').innerHTML = storyHTML(nL); }
  podUI();
});

/* ===== Chuyển động và cử chỉ (theo Designing Fluid Interfaces) ===== */
const RM = matchMedia('(prefers-reduced-motion: reduce)');
// Lò xo: damping ratio (1 = không nảy) và response (giây). Bắt đầu từ vị trí và vận tốc hiện tại nên ngắt giữa chừng được.
function spring(from, to, v0, { damping = 1, response = 0.35 } = {}, onFrame, onDone) {
  const k = Math.pow(2 * Math.PI / response, 2), c = 4 * Math.PI * damping / response;
  let x = from, v = v0, last = 0, id = 0, alive = true; // khung đầu tính tròn 1/60 giây: lấy mốc từ lúc nhấc tay thì khung đầu có dt = 0, vật đứng khựng một nhịp
  const step = now => {
    if (!alive) return; const dt = last ? Math.max(0, Math.min(0.032, (now - last) / 1000)) : 1 / 60; last = now;
    const a = -k * (x - to) - c * v; v += a * dt; x += v * dt;
    if (Math.abs(x - to) < 0.3 && Math.abs(v) < 5) { onFrame(to); alive = false; onDone && onDone(); return; }
    onFrame(x); id = requestAnimationFrame(step);
  };
  id = requestAnimationFrame(step);
  return { stop: () => { alive = false; cancelAnimationFrame(id); return { x, v }; } };
}
const project = (v, d = 0.998) => (v / 1000) * d / (1 - d);
const haptic = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
// Thanh mục: vạch đỏ trượt tới tab đang chọn; bóng mép khi trang đã cuộn
function navIndicator() {
  const nav = document.querySelector('nav'); if (!nav) return;
  let ind = nav.querySelector('.ind'); if (!ind) { ind = document.createElement('i'); ind.className = 'ind'; nav.appendChild(ind); }
  const a = nav.querySelector('a[aria-current=page]'); if (!a) return;
  ind.style.transform = `translateX(${[...nav.querySelectorAll('a')].indexOf(a) * 100}%)`; // các mục rộng bằng nhau nên chỉ cần trượt
}
function xoayVao(el) { if (RM.matches || !el.animate) return; el.animate([{ transform: 'perspective(1400px) rotateY(-72deg)', opacity: .5 }, { transform: 'perspective(1400px) rotateY(0)', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.2,.9,.25,1)' }); }
function viewIn(el) { if (!el || !el.animate) return; el.animate(RM.matches ? [{ opacity: .4 }, { opacity: 1 }] : [{ opacity: .4, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 180, easing: 'ease-out' }); }
// Thẻ ôn: kéo ngang để chấm. Theo ngón tay 1:1, giữ chỗ cầm; thả ra thì đoán điểm dừng theo vận tốc.
function bindSwipe() {
  const card = document.getElementById('card'); if (!card || card.dataset.sw) return; card.dataset.sw = '1';
  let st = null, anim = null, x = 0;
  const hints = () => card.querySelectorAll('.swipehint');
  const paint = nx => { x = nx; const w = card.offsetWidth || 1; card.style.transform = x ? `translateX(${x}px) rotate(${x / w * 6}deg)` : ''; const [no, ok] = hints(); if (ok) ok.style.opacity = Math.max(0, Math.min(1, x / (w * 0.3))); if (no) no.style.opacity = Math.max(0, Math.min(1, -x / (w * 0.3))); };
  card.addEventListener('pointerdown', e => {
    if (!card.classList.contains('swipeable') || e.button > 0 || e.target.closest('button,input,a,select')) return;
    if (anim) { const s = anim.stop(); anim = null; x = s.x; }
    st = { id: e.pointerId, x0: e.clientX - x, y0: e.clientY, hist: [[e.clientX, performance.now()]], lock: null };
  });
  card.addEventListener('pointermove', e => {
    if (!st || e.pointerId !== st.id) return;
    const dy = e.clientY - st.y0;
    if (!st.lock) { if (Math.hypot(e.clientX - (st.x0 + x), dy) < 10) return; st.lock = Math.abs(e.clientX - (st.x0 + x)) > Math.abs(dy) ? 'x' : 'y'; if (st.lock === 'x') { card.setPointerCapture(e.pointerId); card.classList.add('dragging'); } }
    if (st.lock !== 'x') return;
    st.hist.push([e.clientX, performance.now()]); if (st.hist.length > 6) st.hist.shift();
    paint(e.clientX - st.x0);
  });
  const end = e => {
    if (!st || e.pointerId !== st.id) return; const s = st; st = null; card.classList.remove('dragging');
    if (s.lock !== 'x') return;
    const now = performance.now(), h = s.hist.filter(p => now - p[1] < 100), a = h[0], b = h[h.length - 1], v = h.length > 1 && b[1] > a[1] ? (b[0] - a[0]) / ((b[1] - a[1]) / 1000) : 0;
    const w = card.offsetWidth, land = x + project(v), dir = land > w * 0.35 ? 1 : land < -w * 0.35 ? -1 : 0;
    if (dir && !$('#grades').classList.contains('hide')) {
      haptic(12);
      const the = cur, done = () => { paint(0); card.style.opacity = ''; if (cur === the) grade(dir > 0 ? 1 : 0); }; // thẻ còn đang bay mà đã hoàn tác thì không chấm nhầm thẻ khác
      if (RM.matches) { card.style.opacity = '0'; setTimeout(done, 150); return; }
      anim = spring(x, dir * w * 1.3, v, { damping: 1, response: 0.3 }, paint, () => { anim = null; done(); });
    } else anim = spring(x, 0, v, { damping: 0.8, response: 0.35 }, paint, () => { anim = null; });
  };
  card.addEventListener('pointerup', end); card.addEventListener('pointercancel', end);
}
// Thanh đang phát nổi: biết mình đang nghe gì, dừng hoặc quay lại tab Nghe từ bất cứ đâu
function miniUI() {
  let m = document.getElementById('mini');
  if (!m) { m = document.createElement('div'); m.id = 'mini'; m.className = 'miniplay hide'; m.setAttribute('role', 'region'); m.setAttribute('aria-label', 'Đang nghe'); document.body.appendChild(m);
    m.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.m === 'go') location.hash = 'nghe'; else if (P) { if (P.playing) podStop(); else podRun(); } miniUI(); }); }
  const show = P && (P.playing || (P.cont && !P.done && P.i > 0)) && location.hash !== '#nghe';
  m.classList.toggle('hide', !show);
  if (show) { const St = STORY.find(x => x.l === P.l); m.innerHTML = `<b>Bài ${P.l}: ${esc(St.t)}</b><button type="button" data-m="pp">${P.playing ? 'Tạm dừng' : 'Phát'}</button><button type="button" class="pri" data-m="go">Mở</button>`; }
}


/* ===== Học hôm nay: một nút, app tự xếp buổi học theo quỹ thời gian ===== */
const PLAN_STEPS = [['voc', 'Ôn từ vựng'], ['gram', 'Ôn ngữ pháp'], ['deep', 'Nghe sâu'], ['talk', 'Nghe chép & nói theo']];
let planOn = false;
function plan() { const t = today(); if (!S.plan || S.plan.day !== t) S.plan = { day: t, min: (S.plan && S.plan.min) || 30, minT: S.plan && S.plan.minT, done: {} }; S.plan.done = S.plan.done || {}; return S.plan; }
const planCfg = () => PLAN_CFG[plan().min] || PLAN_CFG[30];
const stepName = k => (PLAN_STEPS.find(x => x[0] === k) || ['', ''])[1];
function stepInfo(k) {
  const c = planCfg();
  if (k === 'voc') { const { d, dd, n } = chiaTu(c.voc); return { n: dd + n, min: Math.max(1, Math.ceil((dd * 10 + n * 25) / 60)), txt: dd + n ? `${[dd ? dd + ' thẻ đến hạn' : '', n ? n + ' từ mới' : ''].filter(Boolean).join(' + ')}${d > c.voc ? ` · ${d - c.voc} thẻ còn lại để mai` : ''}` : 'Không có thẻ nào cần ôn' }; }
  if (k === 'gram') { const g = gsrsCounts(), n = Math.min(c.gram, g.due + g.fresh); return { n, min: Math.max(1, Math.ceil(n * 20 / 60)), txt: n ? `${n} thẻ ngữ pháp` : g.total ? 'Không có thẻ nào đến hạn' : 'Chưa mở bài nào: bấm "Đánh dấu đã học" ở mục Bài học' }; }
  if (k === 'deep') { const l = deepLesson(), d = deepDays(l); return { n: 1, min: 6, txt: `Bài ${l}: ${STORY.find(x => x.l === l).t} · ngày ${Math.min(d.length + 1, DEEP_GOAL)}/${DEEP_GOAL}` }; }
  return { n: c.talk, min: Math.ceil(c.talk * 45 / 60), txt: `${c.talk} câu của bài ${tkLesson()} · nghe → gõ lại → nói theo` };
}
const stepDone = k => !!plan().done[k] || (k === 'deep' && deepToday());
const stepSkip = k => (k === 'voc' || k === 'gram') && stepInfo(k).n === 0;
const planNext = () => (PLAN_STEPS.find(([k]) => !stepDone(k) && !stepSkip(k)) || [null])[0];
function planDone(k) { const p = plan(); if (!p.done[k]) { p.done[k] = Date.now(); save(); } }
function planNextBtn() { const k = planNext(); return k ? `<button type="button" class="pri" data-plango="${k}">Tiếp: ${stepName(k)}</button>` : '<span class="tkscore ok">Xong kế hoạch hôm nay ✓</span>'; }
function renderPlan() {
  const el = document.getElementById('plan'); if (!el) return; if (deckDrag?.on) { deckLate = true; return; } // đang vuốt thì đợi thả tay rồi mới vẽ lại
  const p = plan(), nx = planNext(), left = PLAN_STEPS.reduce((a, [k]) => a + (stepDone(k) || stepSkip(k) ? 0 : stepInfo(k).min), 0);
  const nDone = PLAN_STEPS.filter(([k]) => stepDone(k)).length, nAll = PLAN_STEPS.filter(([k]) => stepDone(k) || !stepSkip(k)).length; // phần không có gì để ôn thì không tính
  const OK = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';
  const ARR = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  if (deckAt === null || deckDay !== p.day || deckNx !== nx) { deckAt = Math.max(0, PLAN_STEPS.findIndex(([k]) => k === nx)); deckDay = p.day; deckNx = nx; deckAnim?.stop(); deckAnim = null; deckPos = deckAt; } // vừa xong một phần thì tự sang phần kế
  el.innerHTML = `<div class="ptop"><div class="hnum"><span class="hl">${nx ? 'Còn lại hôm nay' : 'Hôm nay'}</span><span class="hbig">${nx ? left : nDone}<small>${nx ? ' phút' : '/' + nAll + ' phần'}</small></span></div>
      <div class="pside"><div class="seg" role="group" aria-label="Thời gian học hôm nay">${[15, 30, 45].map(m => `<button type="button" data-pmin="${m}" aria-pressed="${p.min === m}">${m}′</button>`).join('')}</div><small>Xong ${nDone}/${nAll} phần</small></div></div>
    <div class="deck" id="deck" role="group" aria-roledescription="bộ thẻ" aria-label="Các phần học hôm nay">${PLAN_STEPS.map(([k, t], i) => { const done = stepDone(k), skip = !done && stepSkip(k), info = stepInfo(k);
      return `<button type="button" class="the-mau dk" data-deck="${i}" style="--mau:${Tranh.mau(i)}"><span class="dkt"><span class="dkn">${done ? 'Xong' : skip ? 'Bỏ qua hôm nay' : info.min + ' phút'}</span>${done ? `<span class="dkok">${OK}</span>` : ''}</span>${Tranh({ voc: 'the', gram: 'nguphap', deep: 'nghe', talk: 'noi' }[k])}<b>${esc(t)}</b><small>${esc(info.txt)}</small></button>`; }).join('')}</div>
    <div class="dkd" aria-hidden="true">${PLAN_STEPS.map(() => '<i></i>').join('')}</div>
    ${nx ? `<button type="button" class="hcta"><span class="ht"></span><span class="harr" aria-hidden="true">${ARR}</span></button>` : '<p class="hdone">Đã xong kế hoạch hôm nay ✓ Muốn học thêm: mở “Luyện thêm” bên dưới.</p>'}`;
  deckPaint(); deckInfo();
}
/* Bộ thẻ: vuốt ngang, bấm thẻ bên cạnh hoặc phím ← → để đổi phần; nút bên dưới mở đúng phần đang ở giữa.
   deckPos là vị trí thật (số lẻ) nên ngón tay nắm lại được giữa chừng mà không giật; deckAt là phần đang chọn. */
let deckAt = null, deckDay = 0, deckNx = null, deckDrag = null, deckPos = 0, deckAnim = null, deckLate = false;
const deckWrap = d => { const N = PLAN_STEPS.length; return ((d + N / 2) % N + N) % N - N / 2; };
function deckPaint() {
  const el = $('#deck'); if (!el) return; const cs = [...el.children], N = cs.length;
  if (el._w === undefined) { el._w = cs[0].offsetWidth || 236; el._r = el.clientWidth >= 900; el.classList.toggle('wide', el._r); } // đo một lần, khi vuốt không phải đo lại từng khung
  const w = el._w, wide = el._r;
  cs.forEach((c, i) => {
    // điện thoại: xếp vòng tròn, thẻ cuối nằm bên trái thẻ đầu; màn rộng: bày cả bốn thẻ, thẻ đang chọn nhô lên
    if (wide) { const on = i === deckAt, x = i - (N - 1) / 2; c.style.transform = `translate(-50%,0) translateX(${x * (w - 6)}px) translateY(${on ? 0 : 16}px) rotate(${on ? 0 : x * 2.4}deg) scale(${on ? 1 : .95})`; c.style.opacity = 1; c.style.zIndex = on ? 10 : 5; return; }
    const d = deckWrap(i - deckPos), a = Math.abs(d); c.style.transform = `translate(-50%,0) translateX(${(d * w * .94).toFixed(2)}px) translateY(${(a * a * 7).toFixed(2)}px) rotate(${(d * 5).toFixed(2)}deg) scale(${(1 - Math.min(a, 1) * .06).toFixed(4)})`;
    const o = Math.max(0, Math.min(1, (1.8 - a) / .35)), z = 10 - Math.round(a * 3); if (c._o !== o) c.style.opacity = c._o = o; if (c._z !== z) c.style.zIndex = c._z = z;
  });
}
function deckInfo() { // chữ, màu nút và chấm theo phần đang chọn
  const el = $('#deck'); if (!el) return;
  [...el.children].forEach((c, i) => { c.setAttribute('aria-current', i === deckAt); c.tabIndex = i === deckAt ? 0 : -1; });
  document.querySelectorAll('.dkd i').forEach((x, i) => x.classList.toggle('on', i === deckAt));
  const [k] = PLAN_STEPS[deckAt], go = stepDone(k) || stepSkip(k) ? planNext() : k, b = document.querySelector('.plan .hcta'); if (!b || !go) return;
  const was = b.dataset.plango; b.dataset.plango = go; b.style.setProperty('--mau', Tranh.mau(PLAN_STEPS.findIndex(x => x[0] === go)));
  b.firstElementChild.innerHTML = `<b>${Object.keys(plan().done).length ? 'Tiếp tục' : 'Bắt đầu'}: ${esc(stepName(go))}</b>`; if (was && was !== go) viewIn(b.firstElementChild);
}
function deckGo(i, v = 0) {
  const n = PLAN_STEPS.length; deckAt = ((i % n) + n) % n; deckAnim?.stop(); deckAnim = null; deckInfo();
  const to = deckPos + deckWrap(deckAt - deckPos), end = () => { deckAnim = null; deckPos = deckAt; deckPaint(); };
  if (RM.matches || !$('#deck') || $('#deck')._r || Math.abs(to - deckPos) < .001) return end();
  const u = ($('#deck')._w || 236) * .94; // lò xo tính bằng px
  deckAnim = spring(deckPos * u, to * u, v * u, { damping: Math.abs(v) > .5 ? .82 : 1, response: .36 }, x => { deckPos = x / u; deckPaint(); }, end);
}
{ const pl = $('#plan'), W = () => ($('#deck')._w || 236) * .94;
  pl.addEventListener('pointerdown', e => { if (!e.target.closest('#deck') || !e.isPrimary || e.button > 0 || $('#deck')._r) return; const mid = !!deckAnim; if (mid) { deckAnim.stop(); deckAnim = null; } deckDrag = { x: e.clientX, y: e.clientY, p0: deckPos, id: e.pointerId, on: false, mid, h: [[e.clientX, e.timeStamp]] }; });
  pl.addEventListener('pointermove', e => {
    const g = deckDrag; if (!g || e.pointerId !== g.id) return; const dx = e.clientX - g.x;
    if (!g.on) { if (Math.hypot(dx, e.clientY - g.y) < 8) return; if (Math.abs(e.clientY - g.y) > Math.abs(dx)) { deckDrag = null; if (g.mid) deckGo(deckAt); return; } g.on = true; g.x = e.clientX; $('#deck').setPointerCapture(g.id); $('#deck').classList.add('drag'); return; }
    g.h.push([e.clientX, e.timeStamp]); if (g.h.length > 6) g.h.shift(); deckPos = g.p0 - dx / W(); deckPaint();
  });
  const up = e => {
    const g = deckDrag; if (!g || e.pointerId !== g.id) return; deckDrag = null; if (!g.on) { if (g.mid) deckGo(deckAt); return; }
    const d = $('#deck'), h = g.h.filter(p => e.timeStamp - p[1] < 100), a = h[0], b = h[h.length - 1], v = h.length > 1 && b[1] > a[1] ? -(b[0] - a[0]) / (b[1] - a[1]) * 1000 / W() : 0; // thẻ/giây
    d.classList.remove('drag'); d.dataset.moved = '1'; setTimeout(() => { delete d.dataset.moved; }, 60);
    const from = Math.round(g.p0), move = deckPos - g.p0, land = Math.abs(move) < .1 || e.type === 'pointercancel' ? from : Math.max(from - 1, Math.min(from + 1, Math.round(deckPos + Math.max(-.45, Math.min(.45, v * .18)))));
    deckGo(land, Math.max(-8, Math.min(8, v))); if (deckLate) { deckLate = false; renderPlan(); }
  };
  pl.addEventListener('pointerup', up); pl.addEventListener('pointercancel', up);
  pl.addEventListener('click', e => { const c = e.target.closest('[data-deck]'); if (c && !$('#deck').dataset.moved && +c.dataset.deck !== deckAt) deckGo(+c.dataset.deck); });
  pl.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d && e.target.closest('#deck')) { e.preventDefault(); deckGo(deckAt + d); $('#deck').children[deckAt].focus({ preventScroll: true }); } });
  const re = () => requestAnimationFrame(() => { const d = $('#deck'); if (d?.offsetParent) { d._w = undefined; [...d.children].forEach(c => { c._o = c._z = undefined; }); deckPaint(); } }); addEventListener('resize', re); addEventListener('doiman', re); addEventListener('giaodien', re); }
function planGo(k) {
  if (!k) return; planOn = true; const c = planCfg(); viewY[{ voc: 'on-tap', gram: 'ngu-phap' }[k] || 'nghe'] = 0;
  if (!$('#gsrs').classList.contains('hide') && !gcur) gsEnd();
  if (TK) tkClose(true);
  $('#done').classList.add('hide'); if ($('#sess').classList.contains('hide')) $('#home').classList.remove('hide');
  vaoDong(); if (k === 'voc') { if (location.hash !== '#on-tap') location.hash = 'on-tap'; startSess({ plan: true, cap: c.voc }); return; }
  if (k === 'gram') { location.hash = 'ngu-phap'; setTimeout(() => gsStart({ plan: true, cap: c.gram }), 30); return; }
  if (k === 'deep') { location.hash = 'nghe'; setTimeout(() => { const o = podOpt(); if (!o.story && !o.qa) { o.story = o.qa = true; S.settings.pod = o; save(); } nL = deepLesson(); nReveal = new Set(); if (P && P.l !== nL) podStop(); renderListen(); lenDau(); podRun(); }, 30); return; }
  if (k === 'talk') { location.hash = 'nghe'; setTimeout(() => tkStart(tkLesson(), { plan: true, n: c.talk }), 30); }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-plango],[data-pmin]'); if (!b) return;
  if (b.dataset.pmin) {
    chotMoi(); const p = plan(), len = +b.dataset.pmin > p.min; p.min = +b.dataset.pmin; p.minT = Date.now();
    // lên mức cao hơn mà còn từ mới: phần từ vựng trở lại chưa xong (ghi như hoàn tác để cửa sổ kia không gộp lại)
    if (len && p.done.voc && chiaTu(planCfg().voc).n) { delete p.done.voc; p.huy = p.huy || {}; p.huy['plan:voc'] = [0, p.minT]; }
    save(); renderHome(); return;
  }
  planGo(b.dataset.plango);
});

/* ===== Kiểm tra đầu vào: người đã học ở ngoài thì không phải học lại từ bài 1 =====
   Mỗi bài hỏi 2 từ, đi theo cụm 3 bài, sai từ 2 câu trong một cụm thì dừng. Từ ở bài đã vững vào lịch ôn rải trong 3 tuần,
   không bỏ qua từ nào: quên thì lịch ôn tự kéo lại. Thẻ đang có giữ nguyên. */
const VAO_KEY = KEY + '.vao', VAO_CUM = 3, VAO_HOI = 2, VAO_RAI = 21;
let VT = null;
const vaoDoc = () => { try { const d = JSON.parse(localStorage.getItem(VAO_KEY)); return d && Array.isArray(d.kq) && d.q && Array.isArray(d.q.o) && [d.q.id, ...d.q.o].every(id => W.some(w => w.id === id)) ? d : null; } catch (e) { return null; } };
const vaoCat = () => { try { if (VT && VT.q) localStorage.setItem(VAO_KEY, JSON.stringify(VT)); else localStorage.removeItem(VAO_KEY); } catch (e) {} };
const vaoLoai = w => /ます$/.test(w.r) ? 'v' : /［な］$/.test(w.k || w.r) || /い$/.test(w.k || '') ? 'a' : 'n';
function vaoCau(l, i, da) { // câu thứ i của bài l: hỏi nghĩa ra từ, rồi hỏi từ ra nghĩa
  const dung = w => !w.dup && !/[～／]/.test(w.r) && !isHomo(w), ds = shuffle(W.filter(w => w.l === l && dung(w) && !da.includes(w.id))), w = ds.find(x => i || x.k) || ds[0]; if (!w) return null;
  const xa = W.filter(x => dung(x) && x.id !== w.id && Math.abs(x.l - l) <= 4 && !meanClash(x.m, w.m) && !confusable(x.k || x.r, w.k || w.r)), cung = xa.filter(x => vaoLoai(x) === vaoLoai(w)), khoa = i ? x => norm(hoiNghia(x)) : x => x.k || x.r;
  const { opts } = mkOpts(w, cung.length >= 6 ? cung : xa, khoa); return { id: w.id, l, i, o: opts.map(x => x.id) };
}
// các bài vững liền nhau từ bài 1: cụm sai dưới 2 câu thì qua, cụm bị dừng thì chỉ tính những bài đầu cụm đúng cả
function vaoKetQua(kq) {
  let l = 0; for (let c = 1; c <= MAXL; c += VAO_CUM) { const cum = kq.filter(x => x.l >= c && x.l < c + VAO_CUM), het = Math.min(c + VAO_CUM - 1, MAXL); if (!cum.some(x => x.l === het)) break;
    if (cum.filter(x => !x.ok).length < 2) { l = het; continue; } for (let b = c; b <= het && cum.filter(x => x.l === b).every(x => x.ok); b++) l = b; break; }
  return l;
}
function vaoTiep() { // câu kế, hoặc null khi đã biết kết quả
  const c = VT.kq.at(-1), da = VT.kq.map(x => x.id); let l = 1, i = 0;
  if (c) { l = c.l; i = c.i + 1; if (i === VAO_HOI) { i = 0; l++; if (c.l % VAO_CUM === 0 && VT.kq.filter(x => x.l > c.l - VAO_CUM && !x.ok).length >= 2) return null; } }
  for (; l <= MAXL; l++, i = 0) { const q = vaoCau(l, i, da); if (q) return q; } return null;
}
function vaoMo() {
  VT = vaoDoc() || { kq: [], q: null, t: Date.now() }; if (!VT.q) VT.q = vaoTiep(); vaoCat();
  ['#home', '#done'].forEach(x => $(x).classList.add('hide')); $('#vao').classList.remove('hide'); vaoVe(); lenDau();
}
function vaoDong() { if ($('#vao').classList.contains('hide')) return; $('#vao').classList.add('hide'); VT = null; if ($('#sess').classList.contains('hide')) $('#home').classList.remove('hide'); renderHome(); }
const vaoMoi = l => W.filter(w => w.l < l && !w.dup && !S.cards[w.id]);
function vaoVe() {
  const X = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  if (!VT.q) {
    const l = VT.chon ?? Math.min(vaoKetQua(VT.kq) + 1, MAXL), n = vaoMoi(l).length, dg = VT.kq.filter(x => x.ok).length;
    $('#vao').innerHTML = `<div class="card"><div class="bigm">${vaoKetQua(VT.kq) ? `Bạn vững tới bài ${vaoKetQua(VT.kq)}` : 'Nên học từ bài 1'}</div><p class="mean">Đúng ${dg}/${VT.kq.length} câu</p>
      <div class="setup"><div><label for="vaoL">Học từ mới từ bài</label><select id="vaoL">${Array.from({ length: MAXL }, (_, i) => `<option value="${i + 1}"${i + 1 === l ? ' selected' : ''}>Bài ${i + 1}</option>`).join('')}</select></div></div>
      <p class="note" id="vaoNote">${l > 1 ? `${n} từ của bài 1–${l - 1} vào lịch ôn, rải trong ${VAO_RAI} ngày. Ngữ pháp bài 1–${l - 1} mở để ôn. Từ nào quên, app sẽ cho gặp lại sớm hơn.` : 'Lịch học giữ như cũ.'}</p>
      <div class="pnext">${l > 1 ? '<button type="button" class="pri" data-vao="dung">Áp dụng</button>' : ''}<button type="button" data-vao="thoi">${l > 1 ? 'Không đổi gì' : 'Về trang học'}</button></div></div>`; return;
  }
  const { q } = VT, tu = id => W.find(w => w.id === id), w = tu(q.id), s = VT.kq.length;
  $('#vao').innerHTML = `<div class="hocb"><button type="button" class="thoat" data-vao="ra" aria-label="Dừng kiểm tra đầu vào">${X}</button><div class="bar"><i style="width:${Math.round(s / (MAXL * VAO_HOI) * 100)}%"></i></div><span class="con">Bài ${q.l}</span><button type="button" class="undo${s ? '' : ' hide'}" data-vao="lui">Câu trước</button></div>
    <div class="card gscard"><span class="tag">Câu ${s + 1}</span>${q.i ? `<div class="ask">Từ này nghĩa là gì?</div><div class="bigm jp">${wordHTML(w)}</div>` : `<div class="ask">Từ nào có nghĩa này?</div><div class="bigm">${hoiDe(w)}</div>`}</div>
    <div class="gsact"><div class="qopts gsopts">${q.o.map(id => `<button type="button" class="qo${q.i ? '' : ' jp'}" data-vo="${esc(id)}">${q.i ? esc(hoiNghia(tu(id))) : wordHTML(tu(id))}</button>`).join('')}</div><div class="gsn"><button type="button" data-vao="quen">Chưa nhớ</button></div></div>`;
}
function vaoDung(l) { // đưa từ của các bài trước bài l vào lịch ôn; bài càng gần thì ôn càng sớm, từ vừa trả lời sai thì mai ôn
  const t = today(), u = Date.now(), sai = new Set(VT.kq.filter(x => !x.ok).map(x => x.id)), ds = vaoMoi(l).sort((a, b) => sai.has(b.id) - sai.has(a.id) || b.l - a.l), nho = ds.length - ds.filter(w => sai.has(w.id)).length; let i = 0;
  for (const w of ds) { const iv = sai.has(w.id) ? 1 : 2 + Math.floor(i++ * (VAO_RAI - 1) / Math.max(1, nho)); S.cards[w.id] = { b: fLvl(iv), s: iv, d: 5, lr: t, due: t + iv, lapses: 0, n: 0, m7: 0, u }; }
  S.gdone = S.gdone || {}; S.gdT = S.gdT || {}; const bai = []; for (let b = 1; b < l; b++) if (!S.gdone[b]) { S.gdone[b] = true; S.gdT[b] = u; bai.push(b); }
  const cu = S.vao; S.vao = { l, t: u }; if (gL < l) gL = l; save();
  return () => { const p = plan(), nay = Date.now(); p.huy = p.huy || {}; for (const w of ds) if (S.cards[w.id] && S.cards[w.id].u === u) { delete S.cards[w.id]; p.huy['cards:' + w.id] = [u - 1, nay]; } for (const b of bai) if (S.gdT[b] === u) { S.gdone[b] = false; S.gdT[b] = nay; } S.vao = { l: cu ? cu.l : 1, t: nay, bo: 1 }; gL = 1; while (S.gdone[gL] && gL < MAXL) gL++; save(); }; // ghi mốc hoàn tác để cửa sổ kia không gộp lại
}
let vaoLui = null;
// lời mời chỉ hiện khi còn nhiều từ chưa học và chưa làm lần nào; luôn làm lại được ở Cài đặt kế hoạch
function vaoRow() {
  const d = vaoDoc(), moi = !S.vao && !S.vaoSau && Object.keys(S.cards).length < 100, el = $('#vaoRow'); if (!el) return;
  el.innerHTML = vaoLui ? '<div class="bkrow de"><div><b>Đã xếp lại lịch học</b><small>Từ mới bắt đầu từ bài ' + S.vao.l + '</small></div><span class="row"><button type="button" data-vao="hoan">Hoàn tác</button><button type="button" data-vao="an">Xong</button></span></div>'
    : d && d.q ? `<div class="bkrow de"><div><b>Kiểm tra đầu vào đang làm dở</b><small>Đã trả lời ${d.kq.length} câu</small></div><span class="row"><button type="button" data-vao="bo">Bỏ</button><button type="button" class="pri" data-vao="mo">Làm tiếp</button></span></div>`
    : moi ? '<div class="bkrow de"><div><b>Đã học một phần ở ngoài?</b><small>Kiểm tra vài phút để khỏi học lại từ bài 1</small></div><span class="row"><button type="button" data-vao="sau">Để sau</button><button type="button" class="pri" data-vao="mo">Kiểm tra</button></span></div>' : '';
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-vao],[data-vo]'); if (!b) return; const k = b.dataset.vao;
  if (k === 'mo') return vaoMo();
  if (k === 'sau') { S.vaoSau = 1; save(); return renderHome(); }
  if (k === 'bo') { try { localStorage.removeItem(VAO_KEY); } catch (er) {} return renderHome(); }
  if (k === 'an') { vaoLui = null; return renderHome(); }
  if (k === 'hoan') { if (vaoLui) vaoLui(); vaoLui = null; return renderHome(); }
  if (!VT) return;
  if (k === 'ra' || k === 'thoi') { if (k === 'thoi') { VT.q = null; vaoCat(); } return vaoDong(); }
  if (k === 'lui') { const c = VT.kq.pop(); if (c) VT.q = c.q; vaoCat(); return vaoVe(); }
  if (k === 'dung') { const l = +$('#vaoL').value; vaoLui = vaoDung(l); vaoCat(); return vaoDong(); }
  if (k !== 'quen' && b.dataset.vo === undefined || !VT.q) return;
  const { q } = VT; VT.kq.push({ id: q.id, l: q.l, i: q.i, ok: b.dataset.vo === q.id, q }); VT.q = vaoTiep(); vaoCat(); vaoVe(); if (!VT.q) lenDau();
});
document.addEventListener('change', e => { if (e.target.id === 'vaoL' && VT) { VT.chon = +e.target.value; vaoVe(); } });

/* ===== Nghe chép & nói theo: nghe câu thu sẵn → gõ lại → nói theo, chấm từng câu ===== */
const tkLesson = () => deepLesson();
function tkPool(l, src) {
  const St = STORY.find(x => x.l === l), L = LESSONS.find(x => x.l === l), out = [];
  if (src !== 'kaiwa' && St) { const ssp = [...new Set(St.lines.map(x => x[3]).filter(Boolean))]; St.lines.forEach(([jp, vi, , sp], i) => out.push({ id: `s:${l}:${i}`, jp, vi, sp, v: sp ? spkVoice(sp, ssp) : { g: 'f', pitch: 1 } })); }
  if (src !== 'story' && L) { const sps = L.k.s.map(x => x[0]); L.k.lines.forEach(([sp, jp, vi], i) => out.push({ id: `k:${l}:${i}`, jp, vi, sp, v: spkVoice(sp, sps) })); }
  return out;
}
let TK = null;
function tkStart(l, opt) {
  opt = opt || {}; podStop(); stopKaiwa(); auUnlock();
  const tk1 = S.tk1 || {}, pool = tkPool(l, opt.src);
  const items = pool.map((it, i) => ({ it, i, p: tk1[it.id] == null ? -1 : tk1[it.id] })).sort((a, b) => a.p - b.p || a.i - b.i).slice(0, opt.n || 8).sort((a, b) => a.i - b.i).map(x => x.it);
  TK = { l, items, i: 0, day: today(), plan: !!opt.plan, src: opt.src, res: [], st: null };
  $('#nbody').classList.add('hide'); $('#talk').classList.remove('hide');
  tkRender(); scrollTo({ top: 0, behavior: 'auto' });
}
function tkClose(silent) { if (dictCb) { try { dict.stop(); } catch (e) {} } auStop(); TK = null; $('#talk').classList.add('hide'); $('#nbody').classList.remove('hide'); if (!silent && location.hash === '#nghe') renderListen(); }
async function tkSay(slow) {
  if (!TK) return; const it = TK.items[TK.i]; if (!it) return;
  auUnlock(); auStop(); await auWait(60);
  await auSay(it.jp, slow ? Object.assign({}, it.v, { rate: Math.min(+S.settings.rate || 1, 0.7) }) : it.v);
}
function lcsMark(t, u) {
  const m = t.length, n = u.length, D = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) D[i][j] = t[i] === u[j] ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]);
  const hit = new Array(m).fill(false); let i = 0, j = 0;
  while (i < m && j < n) { if (t[i] === u[j]) { hit[i] = true; i++; j++; } else if (D[i + 1][j] >= D[i][j + 1]) i++; else j++; }
  return { hit, k: D[0][0] };
}
// Chấm câu gõ lại: kana/kanji so theo chữ (lấy dạng khớp hơn), romaji so theo âm (bỏ qua khác biệt shi/si, dài/ngắn)
function tkCheck(jp, typed) {
  typed = nuaGoc(typed);
  if (/[a-z]/i.test(typed) && !/[぀-ヿ一-鿿]/.test(typed)) {
    const rk = x => roKey(x).replace(/wa/g, 'ha'), T = rk(romaji(sayKey(readOf(jp)))), U = rk(typed), k = lcsMark([...T], [...U]).k;
    return { p: T.length + U.length ? Math.round(200 * k / (T.length + U.length)) : 0, ro: true };
  }
  const u = [...sayKey(typed)];
  // giữ chữ gốc để hiển thị, so sánh trên dạng đã chuẩn hóa (hiragana, bỏ dấu câu)
  const forms = [jp.replace(FURI, '$1'), readOf(jp)].map(f => { const orig = [...f].filter(ch => sayKey(ch)), t = orig.map(ch => sayKey(ch)), m = lcsMark(t, u); return { t: orig, hit: m.hit, p: t.length + u.length ? Math.round(200 * m.k / (t.length + u.length)) : 0 }; });
  return forms[0].p >= forms[1].p ? forms[0] : forms[1];
}
const tkCls = p => p >= 85 ? 'ok' : p >= 60 ? 'mid' : 'bad';
function tkRender() {
  const el = $('#talk'); if (!TK) return;
  const N = TK.items.length, it = TK.items[TK.i];
  if (!it) return tkSummary();
  TK.st = { s1: null, s2: null };
  el.innerHTML = `<div class="bar"><i style="width:${Math.round(TK.i / N * 100)}%"></i></div>
    <div class="card"><span class="tag">Bài ${TK.l} · Câu ${TK.i + 1}/${N}</span><button type="button" class="tkdung" data-tk="quit">Dừng</button>
      <div class="ask">Nghe rồi gõ lại câu vừa nghe</div>
      <div class="row" style="justify-content:center"><button type="button" class="pri" data-tk="play">Nghe</button><button type="button" data-tk="slow">Nghe chậm</button></div>
      <form class="tkstep" id="tkForm"><h4>1. Nghe chép</h4><input class="tkin jp" id="tkIn" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="ja" placeholder="Gõ kana, kanji hoặc romaji…" aria-label="Câu vừa nghe">
        <div class="row" style="margin-top:8px"><button type="submit" class="pri">Kiểm tra</button><button type="button" data-tk="give">Không nghe ra</button></div></form>
      <div id="tkRes" class="tkstep hide"></div>
    </div>`;
  $('#tkForm').addEventListener('submit', e => { e.preventDefault(); tkReveal($('#tkIn').value.trim()); });
  if (matchMedia('(hover: hover)').matches) $('#tkIn').focus();
  tkSay(false);
}
function tkReveal(typed) {
  const it = TK.items[TK.i], st = TK.st; if (st.s1 !== null) return;
  let diff = '', p = 0;
  if (typed) { const r = tkCheck(it.jp, typed); p = r.p; if (!r.ro) diff = `<div class="tkdiff jp">${r.t.map((ch, i) => `<span class="${r.hit[i] ? 'hit' : 'miss'}">${esc(ch)}</span>`).join('')}</div><p class="note">Chữ đỏ gạch dưới: phần bạn nghe sót hoặc gõ sai.</p>`; }
  st.s1 = p; S.tk1 = S.tk1 || {}; S.tk1[it.id] = Math.max(S.tk1[it.id] || 0, p);
  const t = today(); S.days[t] = (S.days[t] || 0) + 1; save();
  $('#tkForm').querySelectorAll('input,button').forEach(x => { x.disabled = true; });
  const box = $('#tkRes'); box.classList.remove('hide');
  box.innerHTML = `<p>${typed ? `Khớp <span class="tkscore ${tkCls(p)}">${p}%</span> · ${p >= 85 ? 'Nghe tốt!' : p >= 60 ? 'Gần đúng.' : 'Nghe lại vài lần rồi đọc theo.'}` : 'Đáp án:'}</p>
    <div class="tkjp jp">${it.sp ? `<b class="nsp">${ruby(SPK[it.sp] || it.sp)}：</b>` : ''}${ruby(it.jp)}</div><div class="gvi">${esc(it.vi || '')}</div>${diff}
    <h4 style="margin-top:14px">2. Nói theo</h4>
    <div class="row"><button type="button" data-tk="play">Nghe lại</button>${dict ? '<button type="button" class="mic" data-tk="mic">Nói theo</button>' : ''}</div>
    <div class="micout" id="tkMic">${dict ? '' : 'Máy này chưa nhận được giọng nói: hãy đọc to theo 2 lần rồi bấm Câu tiếp.'}</div>
    <div class="pnext"><button type="button" class="pri" data-tk="next">${TK.i + 1 < TK.items.length ? 'Câu tiếp' : 'Xem kết quả'}</button></div>`;
  tkSay(false);
}
function tkSummary() {
  const R = TK.res, avg = k => { const v = R.map(x => x[k]).filter(x => x != null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; };
  const a1 = avg('s1'), a2 = avg('s2'), weak = R.filter(x => (x.s1 || 0) < 60);
  if (TK.plan && TK.day === today()) planDone('talk');
  $('#talk').innerHTML = `<div class="card"><span class="stamp">済（す）み</span><div class="bigm">Xong ${R.length} câu!</div>
    <p class="mean">Nghe chép: <span class="tkscore ${tkCls(a1 || 0)}">${a1 == null ? '–' : a1 + '%'}</span>${a2 == null ? '' : ` · Nói theo: <span class="tkscore ${tkCls(a2)}">${a2}%</span>`}</p>
    ${weak.length ? `<p class="note">Câu cần nghe lại (lần sau app sẽ ưu tiên):</p>${weak.map(x => `<div class="sline"><div class="sl"><button type="button" class="say sm" data-tkw="${esc(x.id)}">Nghe</button> <span class="jp">${ruby(x.jp)}</span></div></div>`).join('')}` : '<p class="note">Không có câu nào dưới 60%. Rất tốt!</p>'}
    <div class="pnext">${TK.plan ? planNextBtn() : ''}<button type="button" data-tk="more">Luyện thêm ${TK.items.length} câu</button><button type="button" data-tk="quit">Về tab Nghe</button></div></div>`;
}
$('#talk').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || !TK) return;
  if (b.dataset.tkw) { const x = TK.res.find(r => r.id === b.dataset.tkw); if (x) speak(x.jp, x.v); return; }
  const a = b.dataset.tk; if (!a) return;
  if (a === 'play') return tkSay(false);
  if (a === 'slow') return tkSay(true);
  if (a === 'give') return tkReveal('');
  if (a === 'mic') { const it = TK.items[TK.i]; return micStart(it.jp, $('#tkMic'), b, p => { if (!TK || TK.items[TK.i] !== it) return; TK.st.s2 = Math.max(TK.st.s2 || 0, p); S.tk2 = S.tk2 || {}; S.tk2[it.id] = Math.max(S.tk2[it.id] || 0, p); save(); }); }
  if (a === 'next') { const it = TK.items[TK.i]; TK.res.push({ id: it.id, jp: it.jp, v: it.v, s1: TK.st.s1, s2: TK.st.s2 }); if (dictCb) { try { dict.stop(); } catch (er) {} } TK.i++; tkRender(); scrollTo({ top: 0, behavior: 'auto' }); return; }
  if (a === 'more') { const o = { n: TK.items.length, src: TK.src }; return tkStart(TK.l, o); }
  if (a === 'quit') return tkClose();
});

const VIEWS = ['on-tap', 'ngu-phap', 'nghe', 'kanji', 'kiem-tra', 'tra-cuu', 'tien-do'];
function showDate() {try { const dt = new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' }); $('#hdate').textContent = dt.charAt(0).toUpperCase() + dt.slice(1); } catch (e) {} }
// app để mở qua nửa đêm: ngày, kế hoạch, số thẻ cần ôn đổi theo ngày mới; đang giữa phiên học thì chỉ đổi ngày, phần còn lại đổi khi xong phiên
let shownDay = today(), dayPending = false;
function newDay() {
  if (today() !== shownDay) { shownDay = today(); dayPending = true; showDate(); }
  if (dayPending && !inSession()) { dayPending = false; renderAll(); }
}
setInterval(newDay, 30000);
const viewY = {}, viewSig = {}; let viewAt = '';
// màn đã dựng và dữ liệu chưa đổi thì hiện lại ngay, không dựng lại từ đầu
function viewDraw(k, extra, f) { const sig = [S.updated, today(), extra].join('|'); if (viewSig[k] === sig) return false; f(); viewSig[k] = [S.updated, today(), extra].join('|'); return true; }
function route() {
  const v = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'on-tap';
  if (viewAt) viewY[viewAt] = scrollY; const moved = viewAt !== v; viewAt = v;
  VIEWS.forEach(x => $('#v-' + x).classList.toggle('hide', x !== v));
  const grp = { 'tien-do': 'on-tap', kanji: 'ngu-phap' }[v] || v;
  document.querySelectorAll('nav a').forEach(a => { if (a.dataset.v === grp) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  document.querySelectorAll('[data-sv]').forEach(a => { if (a.dataset.sv === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  $('#vtitle').textContent = { 'on-tap': 'Chào bạn', 'tien-do': 'Tiến độ', 'ngu-phap': 'Bài học', kanji: 'Kanji', nghe: 'Nghe', 'kiem-tra': 'Kiểm tra', 'tra-cuu': 'Tra cứu' }[v];
  showDate(); $('#hStreak2').textContent = streak();
  document.body.dataset.view = v;
  navIndicator(); if (!hoaMan) viewIn($('#v-' + v)); miniUI();
  if (v !== 'ngu-phap') stopKaiwa(); if (v !== 'nghe' && TK) tkClose(true); if (v === 'ngu-phap') { viewDraw(v, gL, renderGram); renderGsrsBar(); } if (v === 'nghe') renderListen(); if (v === 'kanji') viewDraw(v, kSel, renderKanji); if (v === 'kiem-tra') renderTests(); if (v === 'tra-cuu') viewDraw(v, '', renderList); if (v === 'tien-do') renderProgress(); if (v === 'on-tap') renderDeRow(); if (v === 'on-tap' && $('#sess').classList.contains('hide') && $('#vao').classList.contains('hide')) viewDraw(v, '', renderHome);
  if (moved) scrollTo({ top: viewY[v] || 0, behavior: 'instant' });
}
function renderAll() { renderHome(); if (!$('#v-tra-cuu').classList.contains('hide')) renderList(); if (!$('#v-tien-do').classList.contains('hide')) renderProgress(); }
// đang trong phiên học (thẻ từ, thẻ ngữ pháp, nghe chép): giấu thanh mục và các nút không liên quan để chỗ cho thẻ và nút chấm
{ const ds = ['sess', 'gsrs', 'talk', 'vao'].map(id => document.getElementById(id)), coi = () => { const v = document.body.dataset.view; document.body.classList.toggle('hoc', ds.some(e => !e.classList.contains('hide') && e.closest('section').id === 'v-' + v)); };
  const mo = new MutationObserver(coi); ds.forEach(e => mo.observe(e, { attributes: true, attributeFilter: ['class'] })); addEventListener('doiman', coi); }
let hoaMan = false; // đang hòa màn cũ sang màn mới thì không chạy thêm hiệu ứng vào màn
window.addEventListener('hashchange', () => GiaoDien.chuyen(co => { hoaMan = co; try { route(); } finally { hoaMan = false; } dispatchEvent(new Event('doiman')); }));

/* ===== Bản web: chạy offline, âm thanh trong máy, nhận bản mới ===== */
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const isApp = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const mb = n => (n / 1e6).toFixed(1).replace('.', ',');
function renderOffl() {
  const el = $('#offl'); if (!el) return; const a = AmThanh.st, full = a.co >= a.tong;
  el.innerHTML = (isIOS && !isApp() ? '<p class="note"><b>Cài lên iPhone trước khi học:</b> bấm nút Chia sẻ của Safari, chọn Thêm vào MH chính, rồi mở app từ biểu tượng. App đã cài có bộ nhớ riêng, không dùng chung tiến độ với tab Safari này.</p>' : '')
    + `<p class="note">${full ? `Âm thanh offline: đủ ${a.tong} file (${mb(a.byteTong)} MB). Tắt mạng vẫn nghe được.` : `Âm thanh offline: ${a.co}/${a.tong} file · ${mb(a.byteCo)}/${mb(a.byteTong)} MB${a.chay ? ' · đang tải…' : a.loi ? ' · ' + a.loi : ''}`}</p>`
    + (full ? '' : `<div class="bar"><i style="width:${Math.round(100 * a.byteCo / a.byteTong)}%"></i></div>${a.chay ? '' : '<div class="row"><button type="button" id="auGet">Tải âm thanh về máy</button></div>'}`);
}
$('#offl').addEventListener('click', e => { if (e.target.closest('#auGet')) AmThanh.taiHet(); });
AmThanh.bao = () => { renderOffl(); if (AmThanh.st.chay) setSync(`Đang tải âm thanh ${AmThanh.st.co}/${AmThanh.st.tong}`); else if (/tải âm thanh/.test($('#sync').textContent)) setSync('Lưu trên máy này'); };
let coBanMoi = false;
// Bản mới đã sẵn sàng: chỉ tải lại khi đang đứng yên ở Hôm nay, không ngắt phiên học hay đang nghe
function doiBan() { if (coBanMoi && !inSession() && !(P && P.playing) && !kPlaying && ['', '#on-tap'].includes(location.hash) && $('#done').classList.contains('hide')) { coBanMoi = false; location.reload(); } }
// nạp sẵn phông chữ Nhật lúc máy rảnh, để lần đầu mở Bài học hay lật thẻ không phải đợi rồi giật chữ
const warmFonts = () => { try { const f = getComputedStyle(document.documentElement).getPropertyValue('--jpf').split(',')[0]; for (const w of [400, 500, 700]) document.fonts.load(`${w} 18px ${f}`, 'あア日本語').catch(() => {}); } catch (e) {} };
async function initWeb() {
  renderOffl(); (window.requestIdleCallback || (f => setTimeout(f, 600)))(() => { warmFonts(); setTimeout(() => { for (const [k, x, f] of [['ngu-phap', gL, renderGram], ['kanji', kSel, renderKanji]]) if ($('#v-' + k).classList.contains('hide')) viewDraw(k, x, f); }, 400); }, { timeout: 2500 }); // dựng sẵn hai màn nặng lúc máy rảnh
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {}
  if ('serviceWorker' in navigator) {
    const had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) { coBanMoi = true; doiBan(); } });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => { document.addEventListener('visibilitychange', () => { if (!document.hidden) { doiBan(); if (navigator.onLine) reg.update().catch(() => {}); } }); }).catch(() => {});
    window.addEventListener('hashchange', doiBan);
  }
  await AmThanh.dem();
  // Tab Safari trên iPhone có bộ nhớ riêng với app đã cài: không tự tải để khỏi tốn 35 MB hai lần. Bật Tiết kiệm dữ liệu thì chờ bấm nút.
  const tuTai = () => { if (AmThanh.st.co < AmThanh.st.tong && navigator.onLine && !(isIOS && !isApp()) && !(navigator.connection && navigator.connection.saveData)) AmThanh.taiHet(); };
  tuTai(); window.addEventListener('online', tuTai);
}
applySettings(); route(); warnUI(); setSync(S.updated ? 'Lưu trên máy này' : 'Sẵn sàng'); initWeb();
}

/* ===== Hàng nút "Bài 1…25": điện thoại xếp một hàng vuốt ngang, tự đưa nút đang chọn vào giữa ===== */
{ const mid = el => { if (el.scrollWidth <= el.clientWidth) return; const b = el.querySelector('[aria-pressed=true]'); if (b) el.scrollLeft = b.offsetLeft - (el.clientWidth - b.offsetWidth) / 2; };
  let q = 0; const all = () => { cancelAnimationFrame(q); q = requestAnimationFrame(() => document.querySelectorAll('.chips').forEach(mid)); };
  new MutationObserver(ms => { if (ms.some(m => m.type === 'attributes' ? m.target.classList?.contains('chip') : [...m.addedNodes].some(n => n.classList?.contains('chips') || n.classList?.contains('chip')))) all(); }).observe(document.querySelector('.wrap'), { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed'] });
  addEventListener('doiman', all); all(); }
