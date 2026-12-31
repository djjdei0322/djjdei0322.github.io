window.QUIZ_QUESTIONS = [
  {
    "id": 1,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "在 Internet 上，主機之間溝通時實際上認識的是什麼？",
    "options": {
      "A": "組織名稱",
      "B": "IP 位址",
      "C": "網域名稱 (URL)",
      "D": "硬體序號"
    },
    "answer": "B"
  },
  {
    "id": 2,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "DNS 階層最上方的根網域用哪個符號表示？",
    "options": {
      "A": "@",
      "B": "#",
      "C": ".",
      "D": "*"
    },
    "answer": "C"
  },
  {
    "id": 3,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "次要 DNS 嘗試更新失敗後，哪個 SOA 欄位決定隔多久再試？",
    "options": {
      "A": "Refresh",
      "B": "Expire",
      "C": "Serial",
      "D": "Retry"
    },
    "answer": "D"
  },
  {
    "id": 4,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "Ubuntu 的 BIND 實作中，自訂區域宣告應放在哪個檔案？",
    "options": {
      "A": "db.127",
      "B": "named.conf.options",
      "C": "named.conf.local",
      "D": "resolv.conf"
    },
    "answer": "C"
  },
  {
    "id": 5,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "檢查 BIND 是否在標準 DNS 服務埠監聽，應尋找哪個埠號？",
    "options": {
      "A": "53",
      "B": "389",
      "C": "25",
      "D": "80"
    },
    "answer": "A"
  },
  {
    "id": 6,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "父網域將子網域委派給別組管理後，哪個名詞指一組權威伺服器直接管理的 DNS 資料範圍？",
    "options": {
      "A": "Cache",
      "B": "Resolver",
      "C": "Host",
      "D": "Zone"
    },
    "answer": "D"
  },
  {
    "id": 7,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "希望 shop 跟隨 www 的位址變動，且 shop 是單純的別名，應使用哪種記錄？",
    "options": {
      "A": "MX",
      "B": "CNAME",
      "C": "SOA",
      "D": "PTR"
    },
    "answer": "B"
  },
  {
    "id": 8,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "用戶端要求解析器代為追查並回覆最終結果，屬於哪種查詢？",
    "options": {
      "A": "遞迴查詢",
      "B": "區域傳送",
      "C": "反向查詢限定模式",
      "D": "迭代查詢"
    },
    "answer": "A"
  },
  {
    "id": 9,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "次要 DNS 如何判斷主要伺服器的區域資料是否有新版？",
    "options": {
      "A": "比較 A 記錄的數量",
      "B": "比較 SOA 的 Serial",
      "C": "比較 NS 名稱的長度",
      "D": "比較 MX 的優先值"
    },
    "answer": "B"
  },
  {
    "id": 10,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "區域檔以 flag.com.tw. 為起點，哪種寫法明確表示完整名稱且不再附加網域？",
    "options": {
      "A": "www.flag",
      "B": "www.flag.com.tw.",
      "C": "www.flag.com.tw",
      "D": "www"
    },
    "answer": "B"
  },
  {
    "id": 11,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "解析器沒有快取，查詢 www.flag.com.tw 時，根伺服器通常先提供哪項資訊？",
    "options": {
      "A": "tw 的名稱伺服器資訊",
      "B": "flag 的郵件伺服器清單",
      "C": "www 的 IPv4 位址",
      "D": "用戶端的預設閘道"
    },
    "answer": "A"
  },
  {
    "id": 12,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "同一網域有四筆可用的 MX 記錄，哪個優先值會先被嘗試？",
    "options": {
      "A": "5",
      "B": "50",
      "C": "20",
      "D": "10"
    },
    "answer": "A"
  },
  {
    "id": 13,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "要查 example.com 的郵件交換主機，哪個指令最直接？",
    "options": {
      "A": "dig example.com MX",
      "B": "dig example.com A",
      "C": "dig example.com NS",
      "D": "dig example.com SOA"
    },
    "answer": "A"
  },
  {
    "id": 14,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "已知 IP 位址，要找對應的主機名稱，應做哪種查詢？",
    "options": {
      "A": "正解",
      "B": "區域同步",
      "C": "網域委派",
      "D": "反解"
    },
    "answer": "D"
  },
  {
    "id": 15,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "要把 web 主機名稱指向 IPv4 位址，應新增哪種記錄？",
    "options": {
      "A": "A",
      "B": "NS",
      "C": "MX",
      "D": "CNAME"
    },
    "answer": "A"
  },
  {
    "id": 16,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "在 www.flag.com.tw 中，哪一段是頂層網域？",
    "options": {
      "A": "www",
      "B": "flag",
      "C": "tw",
      "D": "com"
    },
    "answer": "C"
  },
  {
    "id": 17,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "要用 dig 指定向 192.0.2.1 查詢，伺服器位址前應加哪個符號？",
    "options": {
      "A": "%",
      "B": "@",
      "C": "#",
      "D": "&"
    },
    "answer": "B"
  },
  {
    "id": 18,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "主機正解正確，但由 IP 查不到名稱。應先檢查反解區域中的哪種記錄？",
    "options": {
      "A": "CNAME",
      "B": "MX",
      "C": "HINFO",
      "D": "PTR"
    },
    "answer": "D"
  },
  {
    "id": 19,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "要指出某區域由哪些權威名稱伺服器負責，應使用哪種記錄？",
    "options": {
      "A": "NS",
      "B": "PTR",
      "C": "MX",
      "D": "A"
    },
    "answer": "A"
  },
  {
    "id": 20,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "DNS 與 BIND",
    "question": "主要 DNS 暫時停機時，哪種配置可讓其他權威主機繼續回覆該區域的查詢？",
    "options": {
      "A": "移除父區域的委派",
      "B": "將所有 A 改為 PTR",
      "C": "調高所有 MX 優先值",
      "D": "建立已同步且資料仍有效的次要 DNS"
    },
    "answer": "D"
  },
  {
    "id": 21,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "在 uid=john,ou=People,dc=example,dc=com 中，哪一段是該使用者的 RDN？",
    "options": {
      "A": "uid=john",
      "B": "dc=example",
      "C": "ou=People",
      "D": "dc=com"
    },
    "answer": "A"
  },
  {
    "id": 22,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "要讓使用者項目具備 Linux 的 POSIX 帳號屬性，講義採用哪個物件類別？",
    "options": {
      "A": "posixGroup",
      "B": "domain",
      "C": "organizationalUnit",
      "D": "posixAccount"
    },
    "answer": "D"
  },
  {
    "id": 23,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "Ubuntu 上負責提供 OpenLDAP 目錄服務的常駐程式是哪一個？",
    "options": {
      "A": "httpd",
      "B": "slapd",
      "C": "named",
      "D": "snmpd"
    },
    "answer": "B"
  },
  {
    "id": 24,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "新增 uid=john,ou=People,dc=lab 時，dc=lab 已存在，但錯誤指出缺少直接上層。應先建立哪一筆？",
    "options": {
      "A": "cn=admin,dc=lab",
      "B": "dc=lab,ou=People",
      "C": "ou=People,dc=lab",
      "D": "uid=john,dc=lab"
    },
    "answer": "C"
  },
  {
    "id": 25,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "管理員希望透過瀏覽器維護 LDAP 帳號，講義使用哪套工具？",
    "options": {
      "A": "MRTG",
      "B": "Nagios Core",
      "C": "LDAP Account Manager",
      "D": "BIND"
    },
    "answer": "C"
  },
  {
    "id": 26,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "兩名使用者屬於同一主群組，但要有不同的 Linux 使用者編號。哪個屬性必須不同？",
    "options": {
      "A": "homeDirectory 的上層目錄",
      "B": "uidNumber",
      "C": "loginShell",
      "D": "gidNumber"
    },
    "answer": "B"
  },
  {
    "id": 27,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "ldapsearch 可連上伺服器，卻因搜尋起點仍使用別組網域而出現 No such object。應修正哪個參數？",
    "options": {
      "A": "-W",
      "B": "-H",
      "C": "-D",
      "D": "-b"
    },
    "answer": "D"
  },
  {
    "id": 28,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "要在 OpenLDAP 主機上將資料庫內容以 LDIF 格式輸出，講義示範哪個工具？",
    "options": {
      "A": "slapcat",
      "B": "slapadd",
      "C": "ldapadd",
      "D": "ldapmodify"
    },
    "answer": "A"
  },
  {
    "id": 29,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "不希望把密碼直接寫入 ldapadd 指令，想執行後才輸入，應用哪個參數？",
    "options": {
      "A": "-w",
      "B": "-D",
      "C": "-f",
      "D": "-W"
    },
    "answer": "D"
  },
  {
    "id": 30,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "多台主機要共用同一套人員目錄，哪種協定最適合查詢這些帳號資料？",
    "options": {
      "A": "LDAP",
      "B": "NTP",
      "C": "SNMP",
      "D": "DNS"
    },
    "answer": "A"
  },
  {
    "id": 31,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "使用者的家目錄正確，但登入後使用的命令直譯器不符預期。應檢查哪個屬性？",
    "options": {
      "A": "gidNumber",
      "B": "displayName",
      "C": "homeDirectory",
      "D": "loginShell"
    },
    "answer": "D"
  },
  {
    "id": 32,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "哪個名稱能完整指出一筆 LDAP 項目在目錄樹中的位置？",
    "options": {
      "A": "DN",
      "B": "CN",
      "C": "DC",
      "D": "OU"
    },
    "answer": "A"
  },
  {
    "id": 33,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "要把人員依部門分層，通常用哪個屬性表示組織單位？",
    "options": {
      "A": "dc",
      "B": "cn",
      "C": "ou",
      "D": "uid"
    },
    "answer": "C"
  },
  {
    "id": 34,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "網域 lab.example.com 依順序轉為 LDAP 網域元件，應寫成哪一項？",
    "options": {
      "A": "dc=lab,dc=example,dc=com",
      "B": "cn=lab.example.com",
      "C": "ou=lab,cn=example,dc=com",
      "D": "dc=com,dc=example,dc=lab"
    },
    "answer": "A"
  },
  {
    "id": 35,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "檢查未使用隱式 TLS 的標準 LDAP 服務時，應先找哪個 TCP 監聽埠？",
    "options": {
      "A": "5666",
      "B": "443",
      "C": "389",
      "D": "636"
    },
    "answer": "C"
  },
  {
    "id": 36,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "ldapadd 要指定以哪個 DN 進行身分驗證，應用哪個參數？",
    "options": {
      "A": "-x",
      "B": "-W",
      "C": "-D",
      "D": "-f"
    },
    "answer": "C"
  },
  {
    "id": 37,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "匯入組織單位後，要依搜尋基底查詢實際存在的項目，應使用哪個工具？",
    "options": {
      "A": "ldapadd",
      "B": "ldapmodify",
      "C": "ldapdelete",
      "D": "ldapsearch"
    },
    "answer": "D"
  },
  {
    "id": 38,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "Ubuntu 安裝 slapd 後，要再次進入套件設定精靈，應使用哪個指令？",
    "options": {
      "A": "slapcat",
      "B": "systemctl status slapd",
      "C": "apt update",
      "D": "dpkg-reconfigure slapd"
    },
    "answer": "D"
  },
  {
    "id": 39,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "已準備好 base-groups.ldif，要新增其中的目錄項目，應選哪個工具？",
    "options": {
      "A": "slappasswd",
      "B": "ldapadd",
      "C": "ldapdelete",
      "D": "ldapsearch"
    },
    "answer": "B"
  },
  {
    "id": 40,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "OpenLDAP 目錄服務",
    "question": "要用講義的帳戶管理介面一次匯入全班資料，應先下載哪種範例檔？",
    "options": {
      "A": "HTML",
      "B": "CSV",
      "C": "PNG",
      "D": "PEM"
    },
    "answer": "B"
  },
  {
    "id": 41,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "想知道一張 X.509 憑證由哪個機構簽發，應查看哪個欄位？",
    "options": {
      "A": "Issuer",
      "B": "Subject",
      "C": "Version",
      "D": "SAN"
    },
    "answer": "A"
  },
  {
    "id": 42,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "修改 default-ssl.conf 後，想在重啟前先檢查 Apache 語法，應執行哪個指令？",
    "options": {
      "A": "systemctl restart apache2",
      "B": "apache2ctl configtest",
      "C": "openssl version",
      "D": "systemctl status apache2"
    },
    "answer": "B"
  },
  {
    "id": 43,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "Ubuntu 已啟用 Apache 的 SSL 模組，接著要啟用預設 HTTPS 站台，應執行哪一項？",
    "options": {
      "A": "a2dissite default-ssl",
      "B": "apache2ctl configtest",
      "C": "a2enmod ssl",
      "D": "a2ensite default-ssl"
    },
    "answer": "D"
  },
  {
    "id": 44,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "系統時鐘正確，瀏覽器卻表示憑證尚未生效。應比較目前時間與哪項資料？",
    "options": {
      "A": "憑證序號",
      "B": "有效期起始時間",
      "C": "私鑰檔案大小",
      "D": "有效期結束時間"
    },
    "answer": "B"
  },
  {
    "id": 45,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "在 openssl req -new -x509 指令中，-days 365 設定的是什麼？",
    "options": {
      "A": "憑證有效天數",
      "B": "私鑰位元長度",
      "C": "憑證序號",
      "D": "網頁快取秒數"
    },
    "answer": "A"
  },
  {
    "id": 46,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "想查出目前命令列執行的 openssl 位於哪個路徑，應使用哪個指令？",
    "options": {
      "A": "openssl req -help",
      "B": "which openssl",
      "C": "openssl x509 -help",
      "D": "openssl version -a"
    },
    "answer": "B"
  },
  {
    "id": 47,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "向 CA 申請簽發憑證時，CSR 的用途為何？",
    "options": {
      "A": "保存瀏覽器歷程",
      "B": "記錄 HTTP 存取日誌",
      "C": "提交申請者資訊與公鑰",
      "D": "備份網站的私鑰"
    },
    "answer": "C"
  },
  {
    "id": 48,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "執行 openssl genrsa -out server.key 2048 後，server.key 儲存什麼？",
    "options": {
      "A": "網站憑證",
      "B": "憑證簽署要求",
      "C": "公開信任清單",
      "D": "RSA 私鑰"
    },
    "answer": "D"
  },
  {
    "id": 49,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "在一般需要驗證網站身分的 TLS 握手中，伺服器送出憑證的主要目的為何？",
    "options": {
      "A": "告知網頁的檔案大小",
      "B": "將伺服器私鑰交給瀏覽器",
      "C": "讓用戶端查驗網站身分及公鑰",
      "D": "指定用戶端的 DNS"
    },
    "answer": "C"
  },
  {
    "id": 50,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "已有一份本機憑證檔，想直接查看其序號及有效期，適合哪個子命令？",
    "options": {
      "A": "openssl x509",
      "B": "openssl req",
      "C": "openssl version",
      "D": "openssl genrsa"
    },
    "answer": "A"
  },
  {
    "id": 51,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "Apache 的哪個設定項目應指向網站私鑰檔？",
    "options": {
      "A": "DocumentRoot",
      "B": "SSLCertificateKeyFile",
      "C": "ServerName",
      "D": "SSLCertificateFile"
    },
    "answer": "B"
  },
  {
    "id": 52,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "要從用戶端觀察遠端網站實際送出的 TLS 憑證，應選哪個子命令？",
    "options": {
      "A": "openssl genrsa",
      "B": "openssl rand",
      "C": "openssl req",
      "D": "openssl s_client"
    },
    "answer": "D"
  },
  {
    "id": 53,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "送交 CA 的申請資料中，哪一項應由伺服器端妥善保管，避免交付給 CA？",
    "options": {
      "A": "私鑰",
      "B": "申請的網域名稱",
      "C": "申請組織名稱",
      "D": "公鑰"
    },
    "answer": "A"
  },
  {
    "id": 54,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "實驗網站使用未加入瀏覽器信任清單的自簽憑證，哪項判斷正確？",
    "options": {
      "A": "可建立加密通道，但瀏覽器可能警告身分未受信任",
      "B": "傳輸必定是明文",
      "C": "只要改用 443 就能取得公開信任",
      "D": "瀏覽器會自動信任所有自簽憑證"
    },
    "answer": "A"
  },
  {
    "id": 55,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "憑證鏈可信且仍在有效期內，www.example.com 可用，改用同站的 shop.example.com 卻顯示名稱不符。應先查什麼？",
    "options": {
      "A": "序號是否為偶數",
      "B": "版本是否等於網站版本",
      "C": "Issuer 是否與 Subject 完全相同",
      "D": "SAN 是否涵蓋 shop.example.com"
    },
    "answer": "D"
  },
  {
    "id": 56,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "Linux 管理員要建立憑證申請並測試 TLS，哪套工具可完成這兩項工作？",
    "options": {
      "A": "OpenLDAP",
      "B": "OpenSSL",
      "C": "MRTG",
      "D": "BIND"
    },
    "answer": "B"
  },
  {
    "id": 57,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "要測試採用隱式 TLS 的 LDAPS 服務，應將 openssl s_client 連至哪個預設埠？",
    "options": {
      "A": "389",
      "B": "636",
      "C": "443",
      "D": "161"
    },
    "answer": "B"
  },
  {
    "id": 58,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "瀏覽器使用 HTTPS 且網址未指定埠號，預設會連至哪個埠？",
    "options": {
      "A": "80",
      "B": "443",
      "C": "636",
      "D": "389"
    },
    "answer": "B"
  },
  {
    "id": 59,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "TLS 連線建立後，主要用哪種方式保護大量網頁資料以兼顧效率？",
    "options": {
      "A": "每個資料區塊都重新簽發憑證",
      "B": "僅附加雜湊值",
      "C": "只以伺服器公鑰加密全部內容",
      "D": "對稱式加密"
    },
    "answer": "D"
  },
  {
    "id": 60,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SSL/TLS 與 OpenSSL 憑證",
    "question": "內部網站由校內 CA 簽發，測試端尚未信任該 CA。已取得可信的 ca.crt，如何讓 s_client 本次驗證使用它？",
    "options": {
      "A": "-servername ca.crt",
      "B": "-connect ca.crt",
      "C": "-CAfile ca.crt",
      "D": "-key ca.crt"
    },
    "answer": "C"
  },
  {
    "id": 61,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "個別介面圖表都已存在，想建立列出各介面的首頁，應使用哪個工具？",
    "options": {
      "A": "indexmaker",
      "B": "snmpwalk",
      "C": "cfgmaker",
      "D": "systemctl"
    },
    "answer": "A"
  },
  {
    "id": 62,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "哪個元件在受管設備上回覆 SNMP 查詢？",
    "options": {
      "A": "Agent",
      "B": "Manager",
      "C": "IndexMaker",
      "D": "瀏覽器"
    },
    "answer": "A"
  },
  {
    "id": 63,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "在 SNMP 與 MRTG 的搭配中，MRTG 主要負責什麼？",
    "options": {
      "A": "簽發網頁憑證",
      "B": "維護人員目錄",
      "C": "分配網路位址",
      "D": "定期收集數值並繪製趨勢圖"
    },
    "answer": "D"
  },
  {
    "id": 64,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "設備偵測到異常時，未等管理端輪詢就主動發出通知，屬於哪種機制？",
    "options": {
      "A": "Get",
      "B": "GetNext",
      "C": "Trap",
      "D": "定期輪詢"
    },
    "answer": "C"
  },
  {
    "id": 65,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "哪個名詞代表定義受管物件名稱、型別與意義的管理資訊庫？",
    "options": {
      "A": "Community",
      "B": "Trap",
      "C": "OID",
      "D": "MIB"
    },
    "answer": "D"
  },
  {
    "id": 66,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "依講義的 MRTG 日圖設定，每 5 分鐘取一個資料點。完整 1 小時含幾個取樣區間？",
    "options": {
      "A": "60 個",
      "B": "30 個",
      "C": "5 個",
      "D": "12 個"
    },
    "answer": "D"
  },
  {
    "id": 67,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "SNMP 架構中，負責集中發出查詢並收集資料的是誰？",
    "options": {
      "A": "Agent",
      "B": "Manager",
      "C": "MIB",
      "D": "OID"
    },
    "answer": "B"
  },
  {
    "id": 68,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "要逐項列出某段 SNMP 物件樹下的資料，應使用哪個工具？",
    "options": {
      "A": "cfgmaker",
      "B": "snmpd",
      "C": "indexmaker",
      "D": "snmpwalk"
    },
    "answer": "D"
  },
  {
    "id": 69,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "要由設備的 SNMP 介面資訊自動建立 mrtg.cfg，應使用哪個工具？",
    "options": {
      "A": "apache2ctl",
      "B": "indexmaker",
      "C": "cfgmaker",
      "D": "snmpd"
    },
    "answer": "C"
  },
  {
    "id": 70,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "在 snmpd.conf 中，agentAddress udp:161 指定了什麼？",
    "options": {
      "A": "管理端儲存圖表的位置",
      "B": "告警接收者名稱",
      "C": "代理程式接收查詢的協定與埠號",
      "D": "輪詢的秒數"
    },
    "answer": "C"
  },
  {
    "id": 71,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "MRTG 已產圖，但圖片寫到錯誤目錄，應優先修改哪個設定？",
    "options": {
      "A": "WorkDir",
      "B": "Options 中的 bits",
      "C": "sysContact",
      "D": "Language"
    },
    "answer": "A"
  },
  {
    "id": 72,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "三台設備皆可透過 SNMP 查詢，要一次產生整合的 MRTG 設定檔，應如何使用 cfgmaker？",
    "options": {
      "A": "將三個位址填入 Language 欄位",
      "B": "只列出第一台設備並將 WorkDir 設為三個目錄",
      "C": "依序列出三組 community@設備位址，指定同一輸出檔",
      "D": "只對第一台執行三次 indexmaker"
    },
    "answer": "C"
  },
  {
    "id": 73,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "若只有一台管理主機需要讀取 SNMP 資料，哪種配置最符合最小權限原則？",
    "options": {
      "A": "允許整個網段讀寫",
      "B": "只允許該主機查詢並授予唯讀權限",
      "C": "允許所有來源唯讀",
      "D": "只允許該主機但授予讀寫權限"
    },
    "answer": "B"
  },
  {
    "id": 74,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "SNMP 中的 1.3.6.1.2.1.1.1.0 屬於哪一類識別資料？",
    "options": {
      "A": "TCP 埠號",
      "B": "MAC 位址",
      "C": "OID",
      "D": "IPv4 位址"
    },
    "answer": "C"
  },
  {
    "id": 75,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "MRTG 圖表要以每秒位元數顯示流量，應在 Options 中加入哪個選項？",
    "options": {
      "A": "UTF-8",
      "B": "WorkDir",
      "C": "bits",
      "D": "growright"
    },
    "answer": "C"
  },
  {
    "id": 76,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "新安裝的 MRTG 第一次執行顯示找不到歷史 log，SNMP 查詢正常。依講義應先怎麼做？",
    "options": {
      "A": "刪除所有監控目標",
      "B": "重建 Apache 憑證",
      "C": "依示範連續執行共三次建立基準資料",
      "D": "改用寫入權限的 community"
    },
    "answer": "C"
  },
  {
    "id": 77,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "管理端要接收標準 SNMP Trap，通常應監聽哪個 UDP 埠？",
    "options": {
      "A": "389",
      "B": "161",
      "C": "5666",
      "D": "162"
    },
    "answer": "D"
  },
  {
    "id": 78,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "rocommunity 中的 ro 代表哪種權限？",
    "options": {
      "A": "唯寫",
      "B": "唯讀",
      "C": "只可重啟服務",
      "D": "可讀寫"
    },
    "answer": "B"
  },
  {
    "id": 79,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "企業要求 SNMP 管理訊息同時具備身分驗證與加密，應選哪種配置？",
    "options": {
      "A": "SNMPv2c 設為唯讀",
      "B": "SNMPv1 改用非預設埠",
      "C": "SNMPv2c 使用較長的 community",
      "D": "SNMPv3 並啟用驗證與隱私保護"
    },
    "answer": "D"
  },
  {
    "id": 80,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "SNMP 與 MRTG 流量監控",
    "question": "若要查詢設備回報的系統說明，應讀取哪個物件？",
    "options": {
      "A": "sysLocation",
      "B": "sysContact",
      "C": "sysDescr",
      "D": "sysName"
    },
    "answer": "C"
  },
  {
    "id": 81,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "NRPE 設定中的 command[check_users] 等號右側應填入什麼？",
    "options": {
      "A": "通知收件者清單",
      "B": "實際外掛路徑與執行參數",
      "C": "允許連入的來源清單",
      "D": "監控網頁的密碼"
    },
    "answer": "B"
  },
  {
    "id": 82,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "要確認系統行程數量是否異常增加，應使用哪個外掛？",
    "options": {
      "A": "check_ping",
      "B": "check_procs",
      "C": "check_disk",
      "D": "check_users"
    },
    "answer": "B"
  },
  {
    "id": 83,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "更換監控伺服器 IP 後，Rocky Linux 的 NRPE 仍只允許舊位址。應更新哪個欄位？",
    "options": {
      "A": "service_description",
      "B": "host_name",
      "C": "allowed_hosts",
      "D": "check_interval"
    },
    "answer": "C"
  },
  {
    "id": 84,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "點選 Nagios 網頁功能後，瀏覽器下載了 CGI 檔案。應優先檢查哪一項？",
    "options": {
      "A": "主機的 DNS 反解",
      "B": "聯絡人的郵件地址",
      "C": "NRPE 的磁碟門檻",
      "D": "Apache 的 CGI 模組及執行設定"
    },
    "answer": "D"
  },
  {
    "id": 85,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "在 Ubuntu 被監控端，要確認 NRPE 服務目前是否運作，應使用哪個指令？",
    "options": {
      "A": "systemctl status snmpd",
      "B": "systemctl status apache2",
      "C": "systemctl status nagios-nrpe-server",
      "D": "systemctl status nagios4"
    },
    "answer": "C"
  },
  {
    "id": 86,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "服務原本正常，首次異常且尚有重試次數，此時通常處於哪種狀態？",
    "options": {
      "A": "ACKNOWLEDGED",
      "B": "HARD",
      "C": "SOFT",
      "D": "RECOVERY"
    },
    "answer": "C"
  },
  {
    "id": 87,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "在 Rocky Linux 執行 systemctl enable nrpe --now，預期效果為何？",
    "options": {
      "A": "僅設為下次開機啟動",
      "B": "只列出目前的服務狀態",
      "C": "立即啟動 NRPE 並設為開機自動啟動",
      "D": "只啟動本次服務而不改開機設定"
    },
    "answer": "C"
  },
  {
    "id": 88,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "只從監控端執行 ping，無法直接得知遠端根目錄剩餘空間。NRPE 如何補足這項限制？",
    "options": {
      "A": "在被監控端執行已定義的外掛並回傳結果",
      "B": "將磁碟容量寫入 DNS",
      "C": "由封包延遲推算容量",
      "D": "把遠端磁碟掛載到瀏覽器"
    },
    "answer": "A"
  },
  {
    "id": 89,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "已有多位 Nagios Web 使用者，再用 htdigest 新增一位時，為何應省略 -c？",
    "options": {
      "A": "-c 會重新建立密碼檔，可能覆蓋原有帳號",
      "B": "-c 會改變介面語言",
      "C": "-c 只允許查詢現有帳號",
      "D": "-c 會關閉 Apache 的 CGI 模組"
    },
    "answer": "A"
  },
  {
    "id": 90,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "Rocky Linux 防火牆要允許監控端連入預設 NRPE 服務，應開放哪一項？",
    "options": {
      "A": "TCP 161",
      "B": "TCP 5666",
      "C": "UDP 5666",
      "D": "UDP 162"
    },
    "answer": "B"
  },
  {
    "id": 91,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "要觀察 Linux 主機的平均系統負載，應選哪個外掛？",
    "options": {
      "A": "check_disk",
      "B": "check_load",
      "C": "check_users",
      "D": "check_procs"
    },
    "answer": "B"
  },
  {
    "id": 92,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "監控端執行 check_nrpe -H 加上用戶端 IP，成功取得 NRPE 版本。可直接確認哪件事？",
    "options": {
      "A": "監控端能與該端的 NRPE 通訊",
      "B": "告警郵件已送達",
      "C": "所有磁碟門檻都正確",
      "D": "所有外掛皆已安裝"
    },
    "answer": "A"
  },
  {
    "id": 93,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "外掛無法判定服務狀態，且沒有可靠數值可比較，哪個服務狀態最合適？",
    "options": {
      "A": "UNREACHABLE",
      "B": "UP",
      "C": "OK",
      "D": "UNKNOWN"
    },
    "answer": "D"
  },
  {
    "id": 94,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "管理員想在同一個網頁查看多台主機和服務的健康狀態，這週使用哪套系統？",
    "options": {
      "A": "OpenSSL",
      "B": "OpenLDAP",
      "C": "Nagios",
      "D": "BIND"
    },
    "answer": "C"
  },
  {
    "id": 95,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "Nagios 服務檢查正常且未達告警門檻時，通常顯示哪個狀態？",
    "options": {
      "A": "OK",
      "B": "UP",
      "C": "UNKNOWN",
      "D": "DOWN"
    },
    "answer": "A"
  },
  {
    "id": 96,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "修改 Nagios 主機定義後，哪個參數可搭配 nagios4 檢查主設定檔？",
    "options": {
      "A": "-w",
      "B": "-v",
      "C": "-c",
      "D": "-H"
    },
    "answer": "B"
  },
  {
    "id": 97,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "遠端能回覆版本，但指定檢查時出現 Command not defined。優先比對哪兩項？",
    "options": {
      "A": "監控端要求的名稱與 NRPE 的 command 名稱",
      "B": "磁碟容量與 ping 延遲",
      "C": "兩台主機的登入使用者數",
      "D": "網頁標題與系統時區"
    },
    "answer": "A"
  },
  {
    "id": 98,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "Rocky Linux 安裝 NRPE 前，課堂使用哪個套件啟用 EPEL 套件庫？",
    "options": {
      "A": "ldap-utils",
      "B": "epel-release",
      "C": "nagios4",
      "D": "apache2-utils"
    },
    "answer": "B"
  },
  {
    "id": 99,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "使用 firewall-cmd 加入永久規則後，想立刻重新載入永久設定，應使用哪個參數？",
    "options": {
      "A": "--list-ports",
      "B": "--list-all",
      "C": "--reload",
      "D": "--state"
    },
    "answer": "C"
  },
  {
    "id": 100,
    "certCode": "SB100",
    "certName": "伺服器架設",
    "chapter": "Nagios 與 NRPE 系統監控",
    "question": "check_users -w 5 -c 10 偵測到 8 位使用者登入，應回報何種狀態？",
    "options": {
      "A": "UNKNOWN",
      "B": "OK",
      "C": "CRITICAL",
      "D": "WARNING"
    },
    "answer": "D"
  }
];
