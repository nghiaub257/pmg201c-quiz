/* Vietnamese study notes for the terminology used in the PMG201C question bank. */
(function () {
  const entries = [
    {
      id: 'evm', name: 'EVM · Earned Value Management', vi: 'Quản lý giá trị thu được',
      match: /\bEVM\b|earned value management|eared value management|earned value integrates|eamed value/i,
      note: 'Đo đồng thời phạm vi đã làm, tiến độ và chi phí tại cùng một thời điểm báo cáo. Ba số gốc là PV, EV và AC, cùng quy về một đơn vị tiền.',
      example: 'PV cho biết đáng lẽ làm được bao nhiêu, EV cho biết thực sự làm được bao nhiêu theo giá ngân sách, AC cho biết đã chi bao nhiêu.'
    },
    {
      id: 'cpi', name: 'CPI · Cost Performance Index', vi: 'Chỉ số hiệu suất chi phí',
      match: /\bCPI\b|cost performance index/i,
      note: 'CPI = EV ÷ AC, khi AC > 0. CPI < 1 cho thấy chi phí thực tế lớn hơn giá trị công việc đạt được. CPI = 1 là đúng mức, CPI > 1 là hiệu suất chi phí thuận lợi.',
      example: 'EV = 80 triệu và AC = 100 triệu thì CPI = 0,80. Mỗi 1 đồng chi ra tạo được 0,80 đồng giá trị theo ngân sách.'
    },
    {
      id: 'spi', name: 'SPI · Schedule Performance Index', vi: 'Chỉ số hiệu suất tiến độ',
      match: /\bSPI\b|schedule performance index/i,
      note: 'SPI = EV ÷ PV, khi PV > 0. SPI < 1 là khối lượng hoàn thành thấp hơn kế hoạch tại mốc đo, SPI > 1 là cao hơn kế hoạch.',
      example: 'EV = 80 triệu, PV = 100 triệu thì SPI = 0,80. Cần xem thêm đường găng để biết chênh lệch này ảnh hưởng ngày hoàn thành ra sao.'
    },
    {
      id: 'ev', name: 'EV · Earned Value', vi: 'Giá trị thu được',
      match: /\bEV\b/i,
      note: 'Ngân sách được phân bổ cho phần công việc đã thực sự hoàn thành tại ngày đo.',
      example: 'Một gói có ngân sách 100 triệu, được công nhận hoàn thành 60%, thì EV là 60 triệu theo cách đo phần trăm hoàn thành.'
    },
    {
      id: 'pv', name: 'PV · Planned Value', vi: 'Giá trị kế hoạch',
      match: /\bPV\b|planned value/i,
      note: 'Ngân sách phân bổ cho phần công việc đáng lẽ hoàn thành theo lịch đến ngày đo.',
      example: 'Mỗi cạnh hàng rào có ngân sách 1.000 USD và kế hoạch xong ba cạnh đến hết ngày 3. Khi đó PV = 3.000 USD.'
    },
    {
      id: 'ac', name: 'AC · Actual Cost', vi: 'Chi phí thực tế',
      match: /\bAC\b|actual cost/i,
      note: 'Chi phí đã phát sinh để thực hiện phần việc tính đến mốc đo. Trong các công thức EVM của bộ đề, chi phí thực tế ký hiệu AC.',
      example: 'Nếu nhóm đã chi 45 triệu tiền công và 10 triệu tiền vật tư, thì AC tại mốc đo là 55 triệu.'
    },
    {
      id: 'cv', name: 'CV · Cost Variance', vi: 'Sai lệch chi phí',
      match: /\bCV\b|cost variance/i,
      note: 'CV = EV − AC. CV âm là chi phí thực tế vượt giá trị ngân sách của công việc đã hoàn thành.',
      example: 'EV = 80 triệu và AC = 100 triệu cho CV = −20 triệu.'
    },
    {
      id: 'sv', name: 'SV · Schedule Variance', vi: 'Sai lệch tiến độ theo giá trị',
      match: /\bSV\b|schedule variances?/i,
      note: 'Trong EVM, SV = EV − PV. Vì EV và PV theo cùng đơn vị giá trị ngân sách, SV cho biết chênh lệch công việc quy theo tiền.',
      example: 'EV = 80 triệu và PV = 100 triệu cho SV = −20 triệu. Để đổi sang ngày chậm, cần phân tích lịch.'
    },
    {
      id: 'bac', name: 'BAC · Budget at Completion', vi: 'Ngân sách cơ sở khi hoàn thành',
      match: /\bBAC\b|budget at completion/i,
      note: 'Tổng ngân sách đã lập cho toàn bộ công việc thuộc đường cơ sở đo hiệu suất. Trong bài EVM, BAC là tổng PV đến cuối kế hoạch.',
      example: 'Bốn cạnh hàng rào có ngân sách 1.000 USD mỗi cạnh thì BAC = 4.000 USD, kể cả khi đang báo cáo ở ngày 3.'
    },
    {
      id: 'eac', name: 'EAC · Estimate at Completion', vi: 'Dự báo chi phí khi hoàn thành',
      match: /\bEAC\b|estimate at completion/i,
      note: 'Dự báo tổng chi phí lúc xong dự án. Dạng tổng quát là EAC = AC + ETC, trong đó ETC là ước tính chi phí phần còn lại. Nếu hiệu suất chi phí hiện tại kéo dài, có thể dùng BAC ÷ CPI.',
      example: 'BAC = 100 triệu và CPI = 0,80 cho EAC = 125 triệu theo giả định hiệu suất chi phí không đổi.'
    },
    {
      id: 'baseline', name: 'Baseline', vi: 'Đường cơ sở',
      match: /\bbaselines?\b|planned performance/i,
      note: 'Phiên bản kế hoạch đã được phê duyệt để đo chênh lệch giữa dự kiến và thực tế. Chỉ cập nhật đường cơ sở khi thay đổi được duyệt.',
      example: 'Ngày phát hành dự kiến trễ hai tuần thì cập nhật dự báo. Đường cơ sở vẫn là mốc đã duyệt cho tới khi có quyết định thay đổi.'
    },
    {
      id: 'pmb', name: 'Performance Measurement Baseline', vi: 'Đường cơ sở đo hiệu suất',
      match: /performance measurement base[- ]?line|performance measurement baseline/i,
      note: 'Đường cơ sở tích hợp phạm vi, lịch và chi phí dùng để đo hiệu suất. Trong EVM, dùng để xác định giá trị kế hoạch tại từng mốc.'
    },
    {
      id: 'cost-baseline', name: 'Cost Baseline vs. Project Budget', vi: 'Đường cơ sở chi phí và ngân sách dự án',
      match: /cost base[- ]?line|budget baseline|cost budget|project budget|cost performance baseline|s-curve/i,
      note: 'Cost baseline là ngân sách được duyệt, phân theo thời gian và có dự phòng bất định. Ngân sách dự án bằng cost baseline cộng management reserve nếu có.',
      example: 'Đường cơ sở 100 triệu và dự phòng quản lý 10 triệu cho tổng ngân sách dự án 110 triệu.'
    },
    {
      id: 'reserves', name: 'Contingency Reserve vs. Management Reserve', vi: 'Hai loại dự phòng',
      match: /contingency|management reserve|estimate padding|add extra cost to the estimate/i,
      note: 'Contingency reserve xử lý bất định hoặc rủi ro đã nhận diện và nằm trong cost baseline. Management reserve dùng cho công việc chưa dự kiến trong phạm vi dự án, được quản lý ngoài baseline.',
      example: 'Dự phòng do đã nhận diện rủi ro trễ giao hàng khác với khoản dự phòng cho việc phát sinh chưa lường trước.'
    },
    {
      id: 'direct-cost', name: 'Direct vs. Indirect Costs', vi: 'Chi phí trực tiếp và gián tiếp',
      match: /direct (?:or indirect|cost)|indirect cost/i,
      note: 'Chi phí trực tiếp quy được cho một dự án hoặc công việc cụ thể. Chi phí gián tiếp phục vụ nhiều dự án hoặc hoạt động và thường được phân bổ theo một tiêu thức.',
      example: 'Vật tư riêng cho dự án là trực tiếp. Chi phí vệ sinh văn phòng dùng chung thường là gián tiếp.'
    },
    {
      id: 'fixed-cost', name: 'Fixed vs. Variable Costs', vi: 'Chi phí cố định và biến đổi',
      match: /variable or fixed|variable costs?|fixed costs?/i,
      note: 'Chi phí cố định ít đổi theo sản lượng trong một phạm vi hoạt động và kỳ nhất định. Chi phí biến đổi thay đổi theo sản lượng.',
      example: 'Tiền thuê xưởng theo tháng thường cố định. Vật tư dùng cho mỗi sản phẩm thay đổi theo số sản phẩm.'
    },
    {
      id: 'cost-plan', name: 'Cost Management Plan', vi: 'Kế hoạch quản lý chi phí',
      match: /cost management|estimate costs|determining the budget|control thresholds|earned value rules/i,
      note: 'Quy định đơn vị đo, độ chính xác ước lượng, ngưỡng sai lệch, cách đo hiệu suất và cách báo cáo hoặc xử lý thay đổi chi phí.'
    },
    {
      id: 'analogous', name: 'Analogous / Top-down Estimating', vi: 'Ước lượng tương tự hoặc từ trên xuống',
      match: /\banalogous\b|top[- ]down|similar project or activity|a past project took/i,
      note: 'Ước lượng tương tự lấy dự án hoặc hoạt động đã làm có thể so sánh rồi hiệu chỉnh sự khác biệt. Đây là một cách ước lượng từ trên xuống, hữu ích khi chưa có đủ chi tiết.'
    },
    {
      id: 'bottom-up', name: 'Bottom-up Estimating', vi: 'Ước lượng từ dưới lên',
      match: /bottoms?[- ]up/i,
      note: 'Ước lượng từng hoạt động hoặc gói công việc nhỏ rồi cộng lên toàn dự án. Cần phạm vi đủ rõ và tốn công hơn ước lượng cấp cao.'
    },
    {
      id: 'parametric', name: 'Parametric Estimating', vi: 'Ước lượng tham số',
      match: /\bparametric\b|reliable formula or model/i,
      note: 'Dùng quan hệ định lượng giữa quy mô công việc và chi phí hoặc thời lượng. Kiểm tra xem dữ liệu lịch sử và đơn giá còn phù hợp với địa điểm, thời gian và năng suất hiện tại.',
      example: 'Chi phí = diện tích × đơn giá cho mỗi mét vuông.'
    },
    {
      id: 'pert', name: 'PERT · Program Evaluation and Review Technique', vi: 'Kỹ thuật đánh giá và rà soát chương trình',
      match: /\bPERT\b|three[- ]point|weighted average/i,
      note: 'Ước lượng ba điểm dùng O (lạc quan), M (khả dĩ nhất) và P (bi quan). PERT beta dùng (O + 4M + P) ÷ 6. Trung bình ba điểm dạng tam giác dùng (O + M + P) ÷ 3.',
      example: 'Với O = 8, M = 14, P = 26 thì PERT = 15.'
    },
    {
      id: 'charter', name: 'Project Charter', vi: 'Điều lệ dự án',
      match: /charter|formally authoriz/i,
      note: 'Văn bản ủy quyền chính thức cho dự án và trao thẩm quyền để PM huy động nguồn lực tổ chức. Thường nêu mục tiêu, phạm vi và yêu cầu cấp cao.',
      example: 'Nhà tài trợ hoặc người khởi xướng có thẩm quyền phê duyệt; PM có thể hỗ trợ soạn.'
    },
    {
      id: 'sponsor', name: 'Project Sponsor', vi: 'Nhà tài trợ dự án',
      match: /\bsponsor(?:s|ship|ing)?\b|\bto sponsor\b/i,
      note: 'Bên bảo trợ, hỗ trợ nguồn lực và giải quyết quyết định ở cấp quản trị. Thẩm quyền phê duyệt thay đổi cụ thể do cơ chế quản trị quy định.'
    },
    {
      id: 'stakeholder', name: 'Stakeholder', vi: 'Bên liên quan',
      match: /\bstakeholders?\b|customer\/user|end users?/i,
      note: 'Người, nhóm hoặc tổ chức có thể ảnh hưởng, chịu ảnh hưởng hoặc cho rằng mình chịu ảnh hưởng bởi dự án.',
      example: 'Khách hàng, người dùng, nhà tài trợ, nhóm dự án và cơ quan quản lý đều có thể là stakeholder.'
    },
    {
      id: 'stake-register', name: 'Stakeholder Register', vi: 'Sổ đăng ký các bên liên quan',
      match: /stakeholder(?:s)? register|assessment information|stakeholder classification|identification information/i,
      note: 'Ghi nhận danh tính, vai trò, kỳ vọng, ảnh hưởng và cách phân nhóm của stakeholder. Sổ rủi ro phục vụ một mục đích riêng.'
    },
    {
      id: 'stake-level', name: 'Stakeholder Engagement Levels', vi: 'Mức độ tham gia của bên liên quan',
      match: /unaware|supportive|leading|engagement levels?|stakeholder expectations/i,
      note: 'Năm mức thường gặp là Unaware (chưa biết), Resistant (phản đối), Neutral (trung lập), Supportive (ủng hộ), Leading (chủ động thúc đẩy thành công).',
      example: 'Đồng ý với dự án là Supportive. Chủ động tháo gỡ vướng mắc để dự án thành công là dấu hiệu Leading.'
    },
    {
      id: 'power-grid', name: 'Power / Interest Grid', vi: 'Ma trận quyền lực và mức độ quan tâm',
      match: /power\/interest|low interest|high interest|keep satisfied|manage closely|keep informed/i,
      note: 'Quyền cao + quan tâm cao → quản lý chặt. Quyền cao + quan tâm thấp → duy trì hài lòng. Quyền thấp + quan tâm cao → cập nhật thông tin. Cả hai thấp → theo dõi.'
    },
    {
      id: 'project-scope', name: 'Project Scope vs. Product Scope', vi: 'Phạm vi dự án và phạm vi sản phẩm',
      match: /(?:project|product) scope|scope exclusion|out of scope|in[- ]scope|only the work required/i,
      note: 'Phạm vi dự án là công việc cần thực hiện. Phạm vi sản phẩm là tính năng, chức năng và đặc tính mà đầu ra phải có.',
      example: 'Cổng đăng nhập hai lớp là phạm vi sản phẩm. Thiết kế, xây dựng, kiểm thử và triển khai cổng là phạm vi dự án.'
    },
    {
      id: 'scope-statement', name: 'Project Scope Statement', vi: 'Tuyên bố phạm vi dự án',
      match: /scope statement|acceptance criteria|scope baseline/i,
      note: 'Mô tả phạm vi, sản phẩm bàn giao, tiêu chí nghiệm thu và phần loại trừ. Tuyên bố đã duyệt, WBS và từ điển WBS hợp thành scope baseline.'
    },
    {
      id: 'scope-plan', name: 'Plan Scope Management', vi: 'Lập kế hoạch quản lý phạm vi',
      match: /plan scope management|scope management plan|scope management section|scope management process/i,
      note: 'Quy định cách xác định phạm vi, lập và duy trì WBS, nghiệm thu sản phẩm bàn giao và kiểm soát thay đổi. Đầu ra gồm kế hoạch quản lý phạm vi và kế hoạch quản lý yêu cầu.'
    },
    {
      id: 'scope-creep', name: 'Scope Creep', vi: 'Mở rộng phạm vi ngoài kiểm soát',
      match: /scope creep|small scope changes|scope keeps changing|inability to say|ability to say/i,
      note: 'Phạm vi tăng mà không điều chỉnh kế hoạch hoặc không qua quy trình kiểm soát phù hợp. Có thể làm tăng chi phí, kéo dài lịch và gây khó kiểm soát yêu cầu.'
    },
    {
      id: 'change-control', name: 'Integrated Change Control / CCB', vi: 'Kiểm soát thay đổi tích hợp',
      match: /change control|change process|change management plan|requested changes|requests? for changes|change thresholds|control scope|change is always/i,
      note: 'Ghi yêu cầu thay đổi, phân tích tác động lên các mục tiêu, xin quyết định từ cấp có thẩm quyền rồi cập nhật kế hoạch. CCB là Change Control Board, hội đồng xét duyệt thay đổi.'
    },
    {
      id: 'triple-constraint', name: 'Triple Constraint', vi: 'Bộ ba ràng buộc dự án',
      match: /triple constraints?|major constraints|project constraints|client asks.*shorten|client asks.*features/i,
      note: 'Ba ràng buộc cổ điển là phạm vi, tiến độ và chi phí. Thay đổi một yếu tố có thể ảnh hưởng hai yếu tố còn lại.',
      example: 'Thêm chức năng có thể cần thêm chi phí, kéo dài lịch hoặc buộc giảm phạm vi khác.'
    },
    {
      id: 'assumptions', name: 'Assumption vs. Constraint', vi: 'Giả định và ràng buộc',
      match: /\bassumptions?\b|a constraint|at (?:most|least) 50%/i,
      note: 'Giả định là điều tạm coi đúng để lập kế hoạch và cần kiểm chứng. Ràng buộc là giới hạn phải tuân theo khi chọn phương án.',
      example: 'Dự kiến được cấp một nhân sự 50% là giả định. Nhà tài trợ xác nhận mức tối đa 50% là ràng buộc.'
    },
    {
      id: 'wbs', name: 'WBS · Work Breakdown Structure', vi: 'Cấu trúc phân rã công việc',
      match: /\bWBS\b|work break[- ]?down structure|work packages?|decompose the work|8[-–]80/i,
      note: 'Phân rã phạm vi theo sản phẩm bàn giao thành các phần nhỏ quản lý được. Gói công việc (work package) là phần tử ở mức thấp nhất của WBS.',
      example: 'Quy tắc 100% yêu cầu WBS bao phủ toàn bộ phạm vi đã duyệt. Quy tắc 8–80 giờ là hướng dẫn kinh nghiệm khi chọn độ lớn gói việc.'
    },
    {
      id: 'wbs-dictionary', name: 'WBS Dictionary', vi: 'Từ điển WBS',
      match: /wbs dictionary|detailed descriptions of work packages|included in each of their work packages/i,
      note: 'Mô tả chi tiết phần tử WBS, có thể ghi phạm vi, trách nhiệm, tiêu chí nghiệm thu, mốc và thông tin ước lượng.'
    },
    {
      id: 'milestone', name: 'Milestone vs. Deliverable', vi: 'Mốc tiến độ và sản phẩm bàn giao',
      match: /\bmilestones?\b|significant event|project deliverables/i,
      note: 'Milestone đánh dấu sự kiện quan trọng và thường có thời lượng bằng 0. Deliverable là đầu ra có thể kiểm chứng.',
      example: 'Báo cáo kiểm thử là sản phẩm bàn giao. Ngày báo cáo được nghiệm thu là mốc.'
    },
    {
      id: 'compress', name: 'Fast Tracking vs. Crashing', vi: 'Hai kỹ thuật nén tiến độ',
      match: /fast[- ]tracking|\bcrashing\b|shorten your.*schedule|reduce the schedule/i,
      note: 'Fast tracking cho công việc vốn tuần tự chồng lấn, tăng rủi ro phải làm lại. Crashing bổ sung nguồn lực hoặc tăng ca để rút thời gian với chi phí tăng phù hợp.',
      example: 'Bắt đầu rà soát phần đã hoàn tất trong lúc phát triển phần còn lại là fast tracking. Thuê thêm người cho công việc găng là một cách crashing.'
    },
    {
      id: 'cpm', name: 'CPM · Critical Path Method', vi: 'Phương pháp đường găng',
      match: /critical path|\bCPM\b|total duration of the project|activity list that includes the duration/i,
      note: 'Đường găng là chuỗi công việc quyết định thời gian hoàn thành sớm nhất của dự án. Trong mạng CPM đơn giản, đó là đường dài nhất theo thời lượng và thường có tổng float bằng 0.'
    },
    {
      id: 'schedule-times', name: 'ES / EF / LS / LF', vi: 'Các mốc bắt đầu và kết thúc sớm, muộn',
      match: /\b(?:ES|EF|LS|LF)\b|early start|early finish|late start|late finish/i,
      note: 'ES = bắt đầu sớm, EF = kết thúc sớm, LS = bắt đầu muộn, LF = kết thúc muộn. Với quy ước thời điểm liên tục, EF = ES + thời lượng và LS = LF − thời lượng.'
    },
    {
      id: 'passes', name: 'Forward Pass / Backward Pass', vi: 'Lượt tính tiến và lượt tính lùi',
      match: /forward pass|backward pass|predecessors?|successors?|critical pass/i,
      note: 'Tính tiến cho ES, EF. Tính lùi cho LS, LF. Với liên kết FS không có độ trễ, ES lấy EF lớn nhất của các tiền nhiệm, LF lấy LS nhỏ nhất của các kế nhiệm.'
    },
    {
      id: 'float', name: 'Total Float / Slack', vi: 'Độ dự trữ thời gian',
      match: /\bfloats?\b|\bslack\b|without delaying the end/i,
      note: 'Mức một công việc có thể lùi mà chưa làm trễ mốc hoàn thành dùng trong tính lịch. Trong CPM thông thường, total float = LS − ES = LF − EF.'
    },
    {
      id: 'pdm', name: 'PDM · FS / SS / FF / SF', vi: 'Bốn quan hệ phụ thuộc theo mốc',
      match: /finish[- ]to[- ]start|start[- ]to[- ]finish|finish[- ]to[- ]finish|start[- ]to[- ]start|online modules/i,
      note: 'Theo chiều tiền nhiệm → kế nhiệm: FS ràng buộc kết thúc → bắt đầu, SS bắt đầu → bắt đầu, FF kết thúc → kết thúc, SF bắt đầu → kết thúc.',
      example: 'Chỉ được bắt đầu sơn khi trát xong là FS. Phải bắt đầu ca mới rồi ca cũ mới được kết thúc là SF.'
    },
    {
      id: 'dependency', name: 'Mandatory / Discretionary / Internal / External Dependency', vi: 'Phân loại quan hệ phụ thuộc',
      match: /dependenc|sequence activities|government agency|mandatory|discretionary|test system must/i,
      note: 'Mandatory là thứ tự bắt buộc, discretionary là thứ tự do nhóm chọn. Internal nằm trong dự án, external phụ thuộc việc hoặc bên ngoài dự án. Một phụ thuộc có thể đồng thời bắt buộc và bên ngoài.'
    },
    {
      id: 'network', name: 'Network Diagram', vi: 'Sơ đồ mạng tiến độ',
      match: /network diagram|logic of a network|sequence of project activities/i,
      note: 'Biểu diễn hoạt động và liên kết trước–sau. Khi có thời lượng, có thể tính các đường qua mạng, mốc sớm/muộn và độ dự trữ.'
    },
    {
      id: 'duration-estimate', name: 'Estimate Activity Durations', vi: 'Ước lượng thời lượng hoạt động',
      match: /estimating activity durations?|activity attributes|resource calendars|resource breakdown structure/i,
      note: 'Ước tính số kỳ làm việc cần cho một hoạt động dựa trên phạm vi, năng lực, lịch sẵn có của nguồn lực và rủi ro. Thời lượng có thể khác số giờ công.'
    },
    {
      id: 's-curve', name: 'S-Curve', vi: 'Đường cong S',
      match: /s-curve/i,
      note: 'Đường biểu diễn giá trị cộng dồn theo thời gian. Trong quản lý chi phí, có thể đối chiếu các đường PV, EV và AC ở cùng mốc.'
    },
    {
      id: 'groups', name: 'Project Management Process Groups', vi: 'Năm nhóm quy trình trong giáo trình',
      match: /process group|\binitiating\b|monitoring and controlling|during project planning|during project executing|close project|close phase/i,
      note: 'Initiating ủy quyền, Planning xác lập cách làm, Executing thực hiện công việc, Monitoring & Controlling theo dõi và xử lý sai lệch, Closing hoàn tất và bàn giao. Các nhóm có thể lặp trong từng giai đoạn.'
    },
    {
      id: 'pm-plan', name: 'Project Management Plan', vi: 'Kế hoạch quản lý dự án',
      match: /project management plan|project plan document|subsidiary plans|integrator|project integration/i,
      note: 'Tích hợp đường cơ sở và các kế hoạch thành phần để hướng dẫn thực hiện, giám sát, kiểm soát và kết thúc dự án.'
    },
    {
      id: 'pm', name: 'Project Manager', vi: 'Quản lý dự án',
      match: /project manager|\bPM\b/i,
      note: 'Người được giao dẫn dắt nhóm để đạt mục tiêu dự án. Vai trò thường gồm tích hợp các kế hoạch, theo dõi thực hiện, điều phối nguồn lực và giao tiếp với các bên liên quan.'
    },
    {
      id: 'project-operations', name: 'Project vs. Operations', vi: 'Dự án và công việc vận hành',
      match: /operational work|unique and temporary|definite beginning|repeats itself|temporary project|reasons projects are initiated|market demand/i,
      note: 'Dự án là nỗ lực tạm thời để tạo đầu ra độc nhất. Vận hành duy trì công việc thường xuyên và lặp lại.'
    },
    {
      id: 'structure', name: 'Functional / Matrix / Projectized', vi: 'Cơ cấu chức năng, ma trận và theo dự án',
      match: /\bprojectized\b|functional organization|functional manager|matrix(?:-based)? organization|matrix type|organization structure|weak matrix|strong(?:est)? matrix|balanced matrix|composite/i,
      note: 'Cơ cấu chức năng đặt quyền chủ yếu ở phòng ban. Ma trận chia quyền giữa PM và quản lý chức năng theo mức yếu, cân bằng hoặc mạnh. Cơ cấu theo dự án thường trao PM quyền cao hơn.'
    },
    {
      id: 'pmo', name: 'PMO · Project Management Office', vi: 'Văn phòng quản lý dự án',
      match: /\bPMO\b|project management office/i,
      note: 'Đơn vị hỗ trợ, kiểm soát hoặc trực tiếp quản lý dự án tùy mô hình. PMO không mặc nhiên có thẩm quyền phê duyệt mọi điều lệ dự án.'
    },
    {
      id: 'pmbok', name: 'PMBOK · Project Management Body of Knowledge', vi: 'Bộ kiến thức quản lý dự án',
      match: /\bPMBOK\b|knowledge areas/i,
      note: 'Khung kiến thức do PMI công bố. Các câu hỏi về năm nhóm quy trình và mười lĩnh vực kiến thức dùng cách phân loại của các phiên bản theo quy trình được giảng trong môn.'
    },
    {
      id: 'raci', name: 'RACI / RAM', vi: 'Ma trận phân công trách nhiệm',
      match: /\bRACI\b|\bRAM\b|responsibility assignment matrix|roles? and responsibilit(?:y|ies)|role conflict|responsible persons/i,
      note: 'RAM là Responsibility Assignment Matrix. RACI gồm Responsible (trực tiếp làm), Accountable (chịu trách nhiệm cuối cùng), Consulted (được hỏi ý kiến), Informed (được cập nhật).',
      example: 'Một nhiệm vụ có thể nhiều người làm, nhưng thông thường chỉ nên có một Accountable.'
    },
    {
      id: 'rbs', name: 'RBS · Risk Breakdown Structure', vi: 'Cấu trúc phân rã rủi ro',
      match: /\bRBS\b|risk break[- ]?down structure/i,
      note: 'Cây phân nhóm nguồn rủi ro, ví dụ kỹ thuật, tổ chức hoặc bên ngoài. Một rủi ro mới vẫn cần ghi nhận dù RBS hiện tại chưa có nhóm phù hợp.',
      example: 'RBS trong câu về rủi ro khác resource breakdown structure, vốn phân nhóm nguồn lực.'
    },
    {
      id: 'risk', name: 'Risk / Threat / Opportunity', vi: 'Rủi ro, đe dọa và cơ hội',
      match: /\brisks?\b|\bthreats?\b|positive events|negative events/i,
      note: 'Rủi ro là sự kiện hoặc điều kiện bất định ảnh hưởng đến ít nhất một mục tiêu. Tác động tiêu cực là đe dọa, tác động tích cực là cơ hội.'
    },
    {
      id: 'risk-treatment', name: 'Risk Responses', vi: 'Chiến lược ứng phó rủi ro',
      match: /mitigat|exploit|enhance|accept a risk|transfer (?:your |the )?risk|risk responses?|another party.*responsible|negative risk has|positive risk has/i,
      note: 'Đe dọa: avoid (loại bỏ), transfer (chuyển giao), mitigate (giảm), accept (chấp nhận). Cơ hội: exploit (chủ động bảo đảm xảy ra), enhance (tăng xác suất/tác động), share (chia sẻ), accept.'
    },
    {
      id: 'risk-register', name: 'Risk Register', vi: 'Sổ đăng ký rủi ro',
      match: /risk register|identification of risks|risk brainstorming|document the risk/i,
      note: 'Ghi rủi ro đã nhận diện, khả năng và tác động, người chịu trách nhiệm, biện pháp ứng phó và trạng thái theo dõi.'
    },
    {
      id: 'risk-plan', name: 'Risk Management Plan', vi: 'Kế hoạch quản lý rủi ro',
      match: /risk management plan|risk management is|management of risk|risk management responsibilities/i,
      note: 'Quy định cách tổ chức quản lý rủi ro: phương pháp, phân công, ngân sách, lịch đánh giá và cách báo cáo. Sổ rủi ro ghi từng rủi ro cụ thể.'
    },
    {
      id: 'swot', name: 'SWOT', vi: 'Điểm mạnh, điểm yếu, cơ hội, đe dọa',
      match: /\bSWOT\b/i,
      note: 'Strengths và Weaknesses thường là yếu tố nội bộ. Opportunities và Threats thường là yếu tố bên ngoài ảnh hưởng đến mục tiêu.'
    },
    {
      id: 'quality', name: 'QA / QC · Quality Assurance / Quality Control', vi: 'Đảm bảo và kiểm soát chất lượng',
      match: /quality assurance|quality control|\bQA\b|\bQC\b|test plan|test cases|product quality|project quality/i,
      note: 'QA thiên về quy trình và phòng ngừa lỗi. QC đo, kiểm tra và xác minh đầu ra so với yêu cầu. Theo cách gọi trong PMBOK 6, Manage Quality bao quát các hoạt động bảo đảm chất lượng.',
      example: 'Đánh giá quy trình kiểm thử là QA. Chạy ca kiểm thử để phát hiện lỗi trên sản phẩm là QC.'
    },
    {
      id: 'quality-principles', name: 'Quality Management', vi: 'Quản lý chất lượng',
      match: /quality management|continuous improvement|prevention over inspection|quality policies|quality standards|customer satisfaction/i,
      note: 'Lập kế hoạch tiêu chuẩn, quản lý quy trình và đo kết quả. Các nguyên tắc thường gặp là đáp ứng yêu cầu khách hàng, phòng ngừa lỗi, cải tiến liên tục và trách nhiệm của cấp quản lý.'
    },
    {
      id: 'quality-charts', name: 'Run Chart / Control Chart / Pareto Chart', vi: 'Biểu đồ theo dõi và phân tích chất lượng',
      match: /run chart|control chart|pareto chart/i,
      note: 'Run chart ghi dữ liệu theo thời gian. Control chart thêm giới hạn kiểm soát để đọc độ ổn định của quy trình. Pareto xếp nguyên nhân theo mức đóng góp để chọn ưu tiên xử lý.'
    },
    {
      id: 'process-improvement', name: 'Process Improvement Plan', vi: 'Kế hoạch cải tiến quy trình',
      match: /process improvement plan|one-time improvement|quality.*everyone/i,
      note: 'Mô tả cách phân tích quy trình, tìm nguyên nhân lãng phí hoặc sai lệch, thử phương án cải tiến và theo dõi kết quả.'
    },
    {
      id: 'com-plan', name: 'Communications Management Plan', vi: 'Kế hoạch quản lý giao tiếp',
      match: /communication(?:s)? (?:management )?plan|best medium for the communication|what they need to know|how information will be communicated/i,
      note: 'Xác định ai cần thông tin gì, khi nào, qua kênh nào và ai gửi. Có thể quy định cách xử lý khi thông tin cần được chuyển cấp.'
    },
    {
      id: 'com-directions', name: 'Upward / Downward / Lateral Communication', vi: 'Giao tiếp lên, xuống và ngang',
      match: /upward communication|downward communication|lateral communication|direct reports|your peers|your subordinates/i,
      note: 'Upward hướng tới cấp trên, downward tới cấp dưới, lateral tới người đồng cấp. Đây là hướng theo cấp bậc tổ chức.'
    },
    {
      id: 'com-methods', name: 'Interactive / Push / Pull Communication', vi: 'Giao tiếp tương tác, chủ động gửi và tự truy cập',
      match: /interactive|\bpush\b|\bpull\b|important announcement|instant message/i,
      note: 'Interactive có trao đổi hai chiều. Push chủ động gửi cho người nhận. Pull để người nhận tự truy cập khi cần.',
      example: 'Họp hỏi đáp là interactive, email thông báo là push, thư viện tài liệu là pull.'
    },
    {
      id: 'com-feedback', name: 'Sender / Receiver / Feedback', vi: 'Người gửi, người nhận và phản hồi',
      match: /\bsender\b|\breceiver\b|clear and effective communication|communicating|shared understanding/i,
      note: 'Người gửi diễn đạt và chọn kênh phù hợp. Người nhận giải mã, hỏi lại và phản hồi xác nhận. Xác nhận đã nhận và xác nhận đã hiểu là hai bước khác nhau.'
    },
    {
      id: 'com-channels', name: 'Communication Channels', vi: 'Kênh giao tiếp giữa các cặp người',
      match: /communication channels/i,
      note: 'Với n người và mỗi cặp có một kênh hai chiều, số kênh lý thuyết là n(n − 1) ÷ 2.',
      example: '8 người tạo 8 × 7 ÷ 2 = 28 kênh.'
    },
    {
      id: 'conflict', name: 'Conflict Resolution', vi: 'Các cách xử lý xung đột',
      match: /\bconflict|confronting|compromising|smoothing|\bforcing\b|unavoidable disagreements/i,
      note: 'Collaborate/confront là cùng giải quyết vấn đề. Compromise là mỗi bên nhượng bộ một phần. Smooth/accommodate là ưu tiên điểm chung hoặc nhường. Force là áp quyết định. Avoid/withdraw là tạm tránh hoặc rút lui.'
    },
    {
      id: 'authority', name: 'Authority vs. Influence', vi: 'Quyền hạn và sức ảnh hưởng',
      match: /\bauthority\b|most influence|influence means/i,
      note: 'Quyền hạn là thẩm quyền chính thức để quyết định, phê duyệt hoặc phân bổ nguồn lực. Sức ảnh hưởng là khả năng tác động tới hành vi hoặc quyết định của người khác.'
    },
    {
      id: 'resources', name: 'Resource Management', vi: 'Quản lý nguồn lực dự án',
      match: /human resource|project human resource|resource requirements|resource quantities|resource shortages|staff your project|term resources|team members.*assigned/i,
      note: 'Lập kế hoạch và phân bổ người, vật tư, thiết bị và các nguồn lực cần thiết. Quản lý nhóm dự án bao gồm tổ chức công việc, hỗ trợ chuyên môn và phát triển đội ngũ.'
    },
    {
      id: 'lessons', name: 'Lessons Learned / Project Archives', vi: 'Bài học kinh nghiệm và hồ sơ dự án',
      match: /lessons learned|project archives|historical records|avoid the same failures/i,
      note: 'Bài học ghi điều đã xảy ra, nguyên nhân và cách cải thiện để dùng ngay hoặc cho dự án sau. Hồ sơ dự án lưu tài liệu đã hoàn tất phục vụ truy xuất và bàn giao.'
    },
    {
      id: 'reports', name: 'Performance Reporting / Variance Analysis', vi: 'Báo cáo hiệu suất và phân tích sai lệch',
      match: /performance reporting|report project status|status reports?|progress reports?|variance analysis|trend analysis|variance thresholds|behind schedule|customer is not happy/i,
      note: 'Đối chiếu thực tế với đường cơ sở, nhận diện nguyên nhân của sai lệch và quyết định có cần điều chỉnh hoặc chuyển cấp. Phân tích xu hướng dùng chuỗi dữ liệu để tìm chiều thay đổi theo thời gian.'
    },
    {
      id: 'procurement', name: 'Procurement / Vendor', vi: 'Mua sắm và nhà cung cấp',
      match: /procurement|\bvendor\b|purchased for the project/i,
      note: 'Quản lý việc mua hoặc thuê hàng hóa, dịch vụ và nguồn lực bên ngoài. Công việc có thể gồm chọn nhà cung cấp, theo dõi hợp đồng và nghiệm thu.'
    },
    {
      id: 'eef-opa', name: 'EEF / OPA', vi: 'Yếu tố môi trường và tài sản quy trình tổ chức',
      match: /enterprise environmental factors?|organizational process assets/i,
      note: 'EEF là điều kiện chi phối dự án như quy định hoặc văn hóa tổ chức. OPA là tài sản dùng lại như mẫu biểu, dữ liệu lịch sử, quy trình và bài học có sẵn.'
    },
    {
      id: 'requirements', name: 'Requirements / Acceptance Criteria', vi: 'Yêu cầu và tiêu chí nghiệm thu',
      match: /requirement management|requirements? specification|requirement analysis|collecting requirements|acceptance criteria/i,
      note: 'Yêu cầu mô tả nhu cầu hoặc điều kiện đầu ra phải đáp ứng. Tiêu chí nghiệm thu chuyển chúng thành điều kiện cụ thể để xác nhận và chấp nhận đầu ra.'
    },
  ];

  const phrases = [
    {
      id: 'except', name: 'EXCEPT / all but one / not one of',
      vi: 'Ngoại trừ · tìm phương án nằm ngoài nhóm',
      match: /\bex\s*-?\s*cept\b|all but one|not one of/i,
      note: 'Đọc tiêu chí sau cụm “all of the following” rồi loại những phương án thỏa tiêu chí. Phương án còn lại là ngoại lệ cần chọn.'
    },
    {
      id: 'negative-question', name: 'Which … is NOT …?',
      vi: 'Hỏi ngược · tìm mục sai hoặc không thuộc',
      match: /(?:which|who)\b.{0,85}\b(?:not|does not|will not|should not)\b|which.{0,110}notpreferred/i,
      note: 'Xác định chữ NOT phủ định điều gì. Chẳng hạn “NOT an input” hỏi đầu ra hoặc mục không liên quan, còn “NOT correct” hỏi phát biểu sai.'
    },
    {
      id: 'best-first', name: 'First / next / best / most appropriate',
      vi: 'Việc đầu tiên, tiếp theo hoặc phù hợp nhất',
      match: /first thing|what should .* do next|which.{0,105}\b(?:best|most correct|most closely|most appropriate|most correctly)\b|select the best|best response|best use/i,
      note: 'Một phương án có thể hợp lý ở bước sau nhưng chưa phù hợp ở thời điểm đề hỏi. Xác định việc nào đã xong và điều kiện nào còn phải kiểm tra.'
    },
    {
      id: 'multiple-answers', name: 'Choose 2 answers',
      vi: 'Chọn đủ hai phương án',
      match: /choose (?:2|two)/i,
      note: 'Đọc số lượng cần chọn. Với câu chọn hai, xét từng lựa chọn độc lập rồi kiểm tra có đủ hai mục thỏa cùng tiêu chí, kể cả khi tiêu chí là “NOT”.'
    },
    {
      id: 'absolute-words', name: 'Always / never / only / all',
      vi: 'Từ giới hạn phạm vi của phát biểu',
      match: /(?:true or false|true or false\s+:).{0,170}\b(?:always|never|only|every|all possible|himself|herself)\b/i,
      note: 'Xác định “luôn”, “không bao giờ”, “chỉ” đang bổ nghĩa cho phần nào. Nếu câu khẳng định tuyệt đối, hãy thử tìm một ngoại lệ hợp lý trước khi đánh giá.'
    },
    {
      id: 'plagued', name: 'Be plagued by requested changes',
      vi: 'Liên tục gặp rắc rối vì các yêu cầu thay đổi',
      match: /plagued by/i,
      note: '“Plagued by” diễn tả vấn đề lặp đi lặp lại. “Requested” mới là được đề xuất, chưa có nghĩa là yêu cầu thay đổi đã được duyệt.'
    },
    {
      id: 'responsibility-phrase', name: 'Primary responsibility / be responsible for',
      vi: 'Trách nhiệm chính · người chịu trách nhiệm về việc gì',
      match: /primary responsibility|responsible for stakeholder|take the most responsibility|be responsible for the risk/i,
      note: 'Tách người chủ trì, người trực tiếp làm, người được tham vấn và người có quyền duyệt. Một vai trò có thể hỗ trợ việc đó mà vẫn không phải người chịu trách nhiệm chính.'
    },
    {
      id: 'high-level', name: 'High-level reporting / information',
      vi: 'Báo cáo hoặc thông tin ở mức tổng quan',
      match: /high[- ]level (?:report|details?|information)|report at a high level/i,
      note: '“High-level” chỉ mức độ tổng hợp. Báo cáo tập trung vào mốc, kết quả và vấn đề cần quyết định thay vì liệt kê từng tác vụ.'
    },
    {
      id: 'in-out', name: 'Inclusions / exclusions · in scope / out of scope',
      vi: 'Hạng mục thuộc hoặc nằm ngoài phần việc đã cam kết',
      match: /\binclusions?\b|\bexclusions?\b|in[- ]scope|out of scope|project exclusions/i,
      note: '“In scope” là phần phải làm theo thỏa thuận. “Out of scope” là phần được nêu rõ là loại trừ, kể cả khi nó liên quan tới sản phẩm.'
    },
    {
      id: 'market-business-legal', name: 'Market demand / business need / legal requirement',
      vi: 'Nhu cầu thị trường, nhu cầu kinh doanh, yêu cầu pháp lý',
      match: /market demand|business need for the project|legal requirement/i,
      note: 'Market demand đến từ nhu cầu thị trường. Business need là vấn đề hoặc mục tiêu nội bộ cần giải quyết. Legal requirement đến từ nghĩa vụ pháp lý cần đáp ứng.'
    },
    {
      id: 'within-baseline', name: 'Within the baselines',
      vi: 'Thực tế vẫn trong giới hạn các mốc đã duyệt',
      match: /within the baselines|update the baseline|completely unachievable/i,
      note: 'Đề cho biết hiệu suất vẫn được xem là trong kế hoạch. Nếu một bên vẫn không hài lòng, cần tìm hiểu nguyên nhân từ kỳ vọng, chất lượng hoặc thông tin.'
    },
    {
      id: 'stands-for', name: 'Acronym / stands for',
      vi: 'Chữ viết tắt đại diện cho cụm nào',
      match: /acronym|\bstands? for\b/i,
      note: 'Câu hỏi yêu cầu dạng viết đầy đủ. Đối chiếu từng chữ với từ tương ứng trong tên tiếng Anh, thay vì chọn cụm nghe gần nghĩa.'
    },
    {
      id: 'at-least-most', name: 'At least vs. at most',
      vi: 'Ít nhất và tối đa',
      match: /\bat (?:least|most)\b/i,
      note: 'At least đặt mức sàn, at most đặt mức trần. Đọc thêm ai đưa ra con số: PM dự kiến chưa xác nhận khác với người phân bổ nguồn lực đã đặt giới hạn.',
      example: 'At least 50% cho phép phân bổ 60%. At most 50% không cho phép vượt 50%.'
    },
    {
      id: 'available-time', name: 'Assigned for … of their available time',
      vi: 'Được bố trí một phần thời gian làm việc đang có',
      match: /assigned.*available time|available time/i,
      note: 'Tỷ lệ này tính trên thời gian khả dụng của người đó. Người còn 20 giờ khả dụng và được phân bổ 50% sẽ dành 10 giờ cho dự án.'
    },
    {
      id: 'input-output', name: 'Input vs. output of a process',
      vi: 'Thông tin dùng để làm và kết quả thu được',
      match: /inputs? to estimating|output (?:of|from)|primary output|\bproject documents updates\b/i,
      note: 'Input có trước hoặc được lấy từ nơi khác để thực hiện quy trình. Output do quy trình tạo ra hoặc cập nhật. Cùng một tài liệu có thể là đầu ra của bước trước và đầu vào của bước sau.'
    },
    {
      id: 'hands-of-schedule', name: 'Needs to … before … can …',
      vi: 'Việc này phải xảy ra trước khi việc kia được phép xảy ra',
      match: /needs to (?:finish|begin) before|must be 100% completed before/i,
      note: 'Đánh dấu động từ ở hai vế: begin là bắt đầu, finish là kết thúc. Đặt vế điều kiện ở trước mũi tên rồi đọc cặp mốc để xác định quan hệ.'
    },
    {
      id: 'ordered-work', name: 'One after the other / sequential activities',
      vi: 'Thực hiện lần lượt, xong phần trước mới đến phần sau',
      match: /one after the other|sequential activities|a specific order/i,
      note: '“One after the other” mô tả lịch nối tiếp. Đếm số việc theo kế hoạch đến mốc đang hỏi, rồi xem câu hỏi đang hỏi một phần hay toàn bộ dự án.'
    },
    {
      id: 'as-of', name: 'At the end of day … / project current …',
      vi: 'Tính đến hết ngày báo cáo',
      match: /end of day|current (?:BAC|PV)/i,
      note: 'Mốc báo cáo là ngày chốt số liệu. PV, EV và AC có thể đổi theo mốc. BAC bao quát toàn bộ công việc đã lập ngân sách.'
    },
    {
      id: 'ahead-behind', name: 'Ahead of / behind / on schedule',
      vi: 'Vượt, chậm hoặc đúng tiến độ',
      match: /\b(?:ahead of|behind|on) schedule\b/i,
      note: 'Đọc kết quả so với kế hoạch tại mốc đo. “Two weeks behind” nói về độ trễ thời gian, còn SPI thể hiện tỷ lệ khối lượng quy theo giá trị.'
    },
    {
      id: 'over-under', name: 'Over / under / on budget',
      vi: 'Vượt, dưới hoặc đúng ngân sách',
      match: /\b(?:over|under|on) budget\b|within the approved budget/i,
      note: '“Over budget” là chi cao hơn cơ sở so sánh phù hợp. Trong câu hỏi CPI, phải so AC với EV của phần việc đã làm, thay vì chỉ so AC với ngân sách toàn dự án.'
    },
    {
      id: 'resource-staffing', name: 'Staff a project / assign resources',
      vi: 'Bố trí nhân sự hoặc phân bổ nguồn lực cho dự án',
      match: /staff your project|assign resources|appropriate resources|suitable resources/i,
      note: '“Staff” trong câu là động từ, nghĩa là bố trí người. Khi đề hỏi làm rõ trách nhiệm sau khi bố trí, hãy tìm tài liệu thể hiện ai làm hoặc báo cáo cho ai.'
    },
    {
      id: 'direct-reports', name: 'Direct reports / peers / senior management',
      vi: 'Cấp dưới báo cáo trực tiếp / đồng cấp / cấp quản lý cấp cao',
      match: /direct reports|senior management|your peers|your subordinates/i,
      note: '“Direct reports” ở đây là người trực tiếp báo cáo cho bạn. “Peers” là người cùng cấp. Nhìn hướng truyền tin trên sơ đồ tổ chức để phân biệt lên, xuống và ngang.'
    },
    {
      id: 'sme', name: 'Subject matter expertise',
      vi: 'Chuyên môn sâu về lĩnh vực đang xét',
      match: /subject matter expertise/i,
      note: 'Người cung cấp chuyên môn có thể góp ý hoặc kiểm tra một quyết định kỹ thuật. Trong RACI, nếu họ được hỏi ý kiến mà không trực tiếp làm nhiệm vụ thì thường là Consulted.'
    },
    {
      id: 'buy-in', name: 'Team buy-in',
      vi: 'Sự đồng thuận và cam kết của nhóm',
      match: /team buy[- ]in/i,
      note: 'Trong câu về lập WBS, “buy-in” nghĩa là thành viên tham gia xây dựng, hiểu phần việc và chấp nhận cam kết thực hiện. Từ này không mang nghĩa mua bằng tiền.'
    },
    {
      id: 'slipping-cracks', name: 'Work slipping through the cracks',
      vi: 'Công việc bị bỏ sót vì không ai để ý hoặc phụ trách',
      match: /slipping through the cracks/i,
      note: 'Đây là thành ngữ. Trong câu về lập WBS, nó chỉ phần việc không có trong danh sách hoặc không rõ ai chịu trách nhiệm.'
    },
    {
      id: 'cohesive', name: 'Put the pieces into a cohesive whole',
      vi: 'Kết hợp các phần thành một tổng thể nhất quán',
      match: /cohesive whole|key interface points/i,
      note: 'Trong quản lý dự án, các “pieces” có thể là kế hoạch, yêu cầu và nhóm thực hiện. “Interface points” là chỗ hai phần giao nhau, chẳng hạn nơi nhóm A bàn giao đầu vào cho nhóm B.'
    },
    {
      id: 'formal-acceptance', name: 'Formal verification and acceptance',
      vi: 'Xác minh và nghiệm thu chính thức',
      match: /formal verification and acceptance|acceptance of the completed/i,
      note: 'Verification kiểm tra đầu ra theo yêu cầu hoặc tiêu chuẩn. Acceptance là quyết định chấp nhận của khách hàng hoặc cấp có thẩm quyền dựa trên tiêu chí đã thống nhất.'
    },
    {
      id: 'closeout', name: 'Close a phase / close a project',
      vi: 'Đóng giai đoạn hoặc đóng dự án',
      match: /close project|close phase|project archives/i,
      note: '“Close” trong ngữ cảnh này là hoàn tất thủ tục: xác nhận đầu ra, bàn giao, lưu hồ sơ và giải phóng nguồn lực phù hợp.'
    },
    {
      id: 'actively-engaged', name: 'Actively engaged in ensuring success',
      vi: 'Chủ động tham gia để dự án thành công',
      match: /actively engaged in ensuring|supported for the work|not against it.*particularly interested/i,
      note: 'Chú ý hành vi được mô tả. Chủ động bỏ công thúc đẩy kết quả, bày tỏ ủng hộ và chỉ không phản đối là ba mức độ tham gia khác nhau.'
    },
    {
      id: 'refresh-data', name: 'Refresh the test system with test data',
      vi: 'Nạp lại dữ liệu cho hệ thống kiểm thử',
      match: /test system must be refreshed/i,
      note: '“Refresh” ở đây là cập nhật hoặc nạp lại bộ dữ liệu kiểm thử. Cụm “must … before” biến việc này thành điều kiện cần trước khi bắt đầu kiểm thử.'
    },
    {
      id: 'likelihood-impact', name: 'Likelihood of occurring / impact if it does',
      vi: 'Khả năng xảy ra và hậu quả nếu xảy ra',
      match: /likelihood|probability and\/or the impact|impactful if/i,
      note: 'Xác suất trả lời “việc này dễ xảy ra đến đâu”. Tác động trả lời “nếu xảy ra thì ảnh hưởng lớn đến đâu”. Một sự kiện có thể hiếm nhưng hậu quả lớn.'
    },
    {
      id: 'capture-opportunity', name: 'Capture / exploit / enhance an opportunity',
      vi: 'Nắm bắt, khai thác hoặc tăng cường cơ hội',
      match: /opportunity is captured|exploit a risk|enhance a risk/i,
      note: '“Capture” là nắm lấy lợi ích. Exploit đặt mục tiêu làm cơ hội xảy ra. Enhance cải thiện xác suất hoặc lợi ích, chưa bảo đảm cơ hội thành hiện thực.'
    },
    {
      id: 'contingency-plan', name: 'Set aside a contingency reserve',
      vi: 'Dành riêng một phần ngân sách dự phòng',
      match: /set aside some contingency|establish contingency plan|develop a contingency plan/i,
      note: '“Set aside” là dành riêng. Reserve là khoản thời gian hoặc tiền dự phòng. Plan là phương án hành động khi có dấu hiệu kích hoạt.'
    },
    {
      id: 'added-removed', name: 'Additional scope / work that will not be completed',
      vi: 'Phạm vi bổ sung và phần việc được loại khỏi dự án mới',
      match: /adding some additional scope|will not be completed in this project|labor rates have increased/i,
      note: 'Khi hiệu chỉnh số giờ lịch sử, cộng phần việc mới và trừ phần không còn. Nếu đơn giá tăng 10%, nhân đơn giá cũ với 1,10; không nhân số giờ với tỷ lệ tăng giá.'
    },
    {
      id: 'labor-hours', name: 'Labor hours / overtime / duration',
      vi: 'Giờ công, giờ làm thêm và thời lượng theo lịch',
      match: /labor hours|\bovertime\b|hours of effort|assigned to the project full time/i,
      note: 'Giờ công cộng thời gian lao động của từng người. Duration là khoảng thời gian trên lịch từ bắt đầu tới kết thúc. Hai người làm song song 4 giờ tạo 8 giờ công và kéo dài 4 giờ lịch.'
    },
    {
      id: 'variance-threshold', name: 'Variance threshold / control threshold',
      vi: 'Ngưỡng sai lệch cần chú ý hoặc hành động',
      match: /variance thresholds|control thresholds|acceptable to be two weeks late/i,
      note: 'Baseline nói “đã cam kết mức nào”. Threshold nói “lệch đến mức nào thì phải điều tra, báo cáo hoặc chuyển cấp”. Độ lệch tự nó chưa cho biết đã vượt ngưỡng hay chưa.'
    },
    {
      id: 'plural-choices', name: 'More than one predecessor / successor',
      vi: 'Nhiều công việc tiền nhiệm hoặc kế nhiệm',
      match: /more than one (?:immediate )?(?:predecessor|successor)|takes? the (?:earliest|latest)/i,
      note: 'Trong bài tính lịch, “latest of” là lấy giá trị lớn nhất, “earliest of” là lấy nhỏ nhất trong các giá trị được nêu. Vẫn phải đọc đúng loại mốc ES, EF, LS hay LF.'
    },
    {
      id: 'issues-log', name: 'Issues log / escalate to the CCB',
      vi: 'Sổ vấn đề / trình hội đồng duyệt thay đổi',
      match: /issues log|elevated to the change control board/i,
      note: 'Issue là vấn đề đang tồn tại, khác rủi ro chưa xảy ra. Ghi vào issues log giúp theo dõi, nhưng không thay cho việc đánh giá và phê duyệt yêu cầu đổi phạm vi.'
    },
    {
      id: 'bidirectional', name: 'Multidirectional / at their own discretion',
      vi: 'Trao đổi đa chiều / tự chọn thời điểm truy cập',
      match: /multidirectional|at their own discretion/i,
      note: '“Multidirectional” cho biết người nhận cũng có thể phản hồi. “At their own discretion” cho biết người nhận chủ động truy cập khi cần thay vì thông tin được đẩy đến họ.'
    },
    {
      id: 'undefined', name: 'Definite vs. undefined start and finish',
      vi: 'Có điểm bắt đầu và kết thúc xác định hay không',
      match: /(?:definite|defined|undefined) (?:start and finish|beginning and end)/i,
      note: '“Undefined” đảo nghĩa của “defined”. Một dự án có điểm bắt đầu và kết thúc dù ngày kết thúc dự kiến có thể thay đổi khi cập nhật kế hoạch.'
    },
    {
      id: 'decomposition', name: 'Deliverable-oriented hierarchical decomposition',
      vi: 'Phân rã theo cấp bậc, lấy sản phẩm bàn giao làm trọng tâm',
      match: /deliverable-oriented hierarchical|how far to decompose/i,
      note: 'Bắt đầu từ đầu ra cần bàn giao, chia thành phần nhỏ và tiếp tục đến các gói việc có thể giao, ước lượng và kiểm soát. Đây là cấu trúc phạm vi, chưa phải thứ tự trên lịch.'
    },
    {
      id: 'against-baseline', name: 'Compare actual performance against the baseline',
      vi: 'Đối chiếu hiệu suất thực tế với đường cơ sở',
      match: /compare.{0,80}against the.{0,70}baseline|compare actual performance to/i,
      note: '“Against” ở đây nghĩa là lấy một mốc làm chuẩn đối chiếu. Dùng cùng ngày đo và cùng thước đo để xác định sai lệch.'
    },
    {
      id: 'follow-up', name: 'Follow up / acknowledge',
      vi: 'Theo dõi tiếp / xác nhận đã nhận',
      match: /follow[- ]up|acknowledge that the sent message/i,
      note: 'Follow up là liên hệ lại sau thông báo để chốt thông tin, kiểm tra hiểu hoặc nhắc hành động. Acknowledge là xác nhận đã nhận; kiểm tra hiểu đúng có thể cần người nhận diễn đạt lại.'
    },
    {
      id: 'unsatisfactory', name: 'Eliminate causes of unsatisfactory performance',
      vi: 'Xử lý nguyên nhân khiến hiệu suất không đạt yêu cầu',
      match: /eliminate causes of unsatisfactory/i,
      note: 'Phát hiện đầu ra sai lệch và xử lý nguyên nhân là hai việc liên quan. Ví dụ, sửa bản in lỗi xử lý một sản phẩm. Hiệu chuẩn máy in xử lý nguyên nhân làm lỗi lặp lại.'
    },
    {
      id: 'derive', name: 'Be used to derive …',
      vi: 'Được dùng làm cơ sở để xây dựng …',
      match: /used to der(?:i)?ve/i,
      note: 'Xác định tài liệu nào có trước và thông tin nào có thể tạo từ nó. Một tài liệu có thể hỗ trợ xây dựng lịch hoặc ước lượng mà bản thân chưa phải lịch hoặc ước lượng.'
    },
    {
      id: 'most-likely', name: 'Optimistic / most likely / pessimistic',
      vi: 'Lạc quan / khả dĩ nhất / bi quan',
      match: /most likely of the estimated|optimistic value|pessimistic one/i,
      note: 'Most likely là kịch bản được xem là khả dĩ nhất, chưa phải trung bình ba giá trị. Trong PERT beta, kịch bản này mang trọng số lớn nhất.'
    },
  ];

  // Linked concepts supply the variables needed to read the formulas in a question.
  const related = {
    cpi: ['ev', 'ac'], spi: ['ev', 'pv'], cv: ['ev', 'ac'], sv: ['ev', 'pv'],
    eac: ['bac', 'cpi'], evm: ['ev', 'pv', 'ac'],
  };
  const entryById = new Map(entries.map(entry => [entry.id, entry]));
  const compactTerms = new Set(['pm', 'stakeholder', 'risk', 'baseline']);
  const selectedQuestionTerms = {
    21: ['parametric'], 50: ['conflict'], 62: ['reports'],
    89: ['project-operations'], 139: ['change-control'], 169: ['scope-statement'],
    193: ['power-grid'], 204: ['lessons'], 212: ['cpm', 'passes', 'schedule-times'],
    256: ['raci', 'quality-charts'], 279: ['reserves', 'cost-plan'],
  };

  function forQuestion(question) {
    const stem = question.en;
    const options = question.opts.map(option => option.en).join(' ');
    const topicMatches = entries.filter(entry => entry.match.test(stem));
    const optionMatches = entries.filter(entry => entry.match.test(options));
    const ids = new Set(selectedQuestionTerms[question.id] || []);
    for (const entry of [...topicMatches, ...optionMatches]) {
      if (!compactTerms.has(entry.id)) ids.add(entry.id);
    }
    for (const entry of topicMatches) {
      if (compactTerms.has(entry.id) && ids.size < 4) ids.add(entry.id);
    }
    if (!ids.size) {
      for (const entry of optionMatches) ids.add(entry.id);
    }
    for (const id of ids) {
      for (const dependency of related[id] || []) ids.add(dependency);
    }
    return [...ids].map(id => entryById.get(id));
  }

  function phrasesForQuestion(question) {
    const optionText = question.opts.map(option => option.en).join(' ');
    const wordingIds = new Set(['except', 'negative-question', 'best-first', 'multiple-answers', 'absolute-words']);
    return phrases.filter(phrase => {
      const text = wordingIds.has(phrase.id) ? question.en : question.en + ' ' + optionText;
      return phrase.match.test(text);
    });
  }

  window.PMGGlossary = { forQuestion, phrasesForQuestion, entries, phrases };
})();
