import { useState } from 'react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="app">
      {/* 頂部導航 */}
      <nav className="navbar">
        <div className="container">
          <div className="logo">
            <h1>🧢 國立台北教育大學系際瓶蓋棒球賽</h1>
          </div>
          <ul className="nav-links">
            <li><a href="#" onClick={() => setActiveTab('overview')}>活動介紹</a></li>
            <li><a href="#" onClick={() => setActiveTab('rules')}>賽制規則</a></li>
            <li><a href="#" onClick={() => setActiveTab('schedule')}>賽程安排</a></li>
            <li><a href="#" onClick={() => setActiveTab('teams')}>參賽隊伍</a></li>
            <li><a href="#" onClick={() => setActiveTab('marketing')}>行銷策略</a></li>
            <li><a href="#" onClick={() => setActiveTab('smart')}>目標設定</a></li>
            <li><a href="#" onClick={() => setActiveTab('contact')}>聯絡我們</a></li>
          </ul>
        </div>
      </nav>

      {/* 主要內容區 */}
      <main className="main-content">
        <div className="container">
          {/* 活動介紹 */}
          {activeTab === 'overview' && (
            <section className="section">
              <h2>活動介紹</h2>
              <div className="intro-grid">
                <div className="intro-card">
                  <h3>🎯 活動主旨</h3>
                  <p>瓶蓋棒球是一項起源於日本的新興運動，以其極低的器材門檻、不受場地限制的特性而受到歡迎。本活動旨在提供校內各系所學生一個低門檻、高參與度的體育交流平台。</p>
                </div>
                <div className="intro-card">
                  <h3>⚾ 為什麼選擇瓶蓋棒球？</h3>
                  <ul>
                    <li>✓ 器材成本極低（僅需瓶蓋與塑膠球棒）</li>
                    <li>✓ 場地需求小（半徑 13 公尺即可）</li>
                    <li>✓ 不需跑壘，運動傷害風險低</li>
                    <li>✓ 適合各體能程度的學生參與</li>
                  </ul>
                </div>
                <div className="intro-card">
                  <h3>📅 活動基本資訊</h3>
                  <p><strong>時間：</strong>2026年5月中旬（週末），為期兩天</p>
                  <p><strong>地點：</strong>國立台北教育大學室內體育館</p>
                  <p><strong>隊伍：</strong>15 支系際隊伍</p>
                  <p><strong>預算：</strong>NT$23,500</p>
                </div>
              </div>
            </section>
          )}

          {/* 賽制規則 */}
          {activeTab === 'rules' && (
            <section className="section">
              <h2>賽制規則</h2>
              
              <div className="rules-section">
                <h3>隊伍編制</h3>
                <div className="rule-box">
                  <p><strong>每隊 5 人先發陣容：</strong></p>
                  <ul>
                    <li>投手 1 名</li>
                    <li>捕手 1 名</li>
                    <li>內/外野手 2 名</li>
                    <li>指定打擊（DH）1 名（不上場守備）</li>
                  </ul>
                  <p><strong>報名人數上限：</strong>10 人</p>
                </div>
              </div>

              <div className="rules-section">
                <h3>核心規則</h3>
                <div className="rule-box">
                  <p><strong>比賽局數：</strong>6 局制</p>
                  <p><strong>無跑壘制：</strong>改以「落點判定」推進壘包</p>
                  
                  <h4>打擊結果判定：</h4>
                  <table className="rules-table">
                    <thead>
                      <tr>
                        <th>結果</th>
                        <th>判定條件</th>
                        <th>進壘數</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>一壘安打</td>
                        <td>瓶蓋落於界內地板，或觸及界外前落地一次</td>
                        <td>1 壘</td>
                      </tr>
                      <tr>
                        <td>二壘安打</td>
                        <td>瓶蓋觸及全壘打牆或界內障礙物</td>
                        <td>2 壘</td>
                      </tr>
                      <tr>
                        <td>全壘打</td>
                        <td>瓶蓋未觸地直接飛越全壘打牆</td>
                        <td>4 壘（得分）</td>
                      </tr>
                    </tbody>
                  </table>

                  <h4>出局判定：</h4>
                  <ul>
                    <li>打者揮棒落空三次（三振）</li>
                    <li>瓶蓋直接落於內野區域（內野滾地出局）</li>
                    <li>瓶蓋被守備員在空中直接接殺</li>
                  </ul>
                </div>
              </div>

              <div className="rules-section">
                <h3>場地規格</h3>
                <div className="rule-box">
                  <p><strong>場地尺寸：</strong>半徑 13 公尺的 90 度扇形</p>
                  <p><strong>投手線距離：</strong>9.22 公尺（正規棒球的一半）</p>
                  <p><strong>全壘打牆高度：</strong>約 70-80 公分</p>
                  <p><strong>器材規格：</strong></p>
                  <ul>
                    <li>瓶蓋：直徑 26-33mm（標準寶特瓶蓋）</li>
                    <li>球棒：長度 810mm 以下的塑膠棒</li>
                  </ul>
                </div>
              </div>
            </section>
          )}

          {/* 賽程安排 */}
          {activeTab === 'schedule' && (
            <section className="section">
              <h2>賽程安排</h2>
              
              <div className="schedule-section">
                <h3>第一天：分組預賽</h3>
                <div className="schedule-box">
                  <p><strong>賽制：</strong>15 支隊伍分為 5 組，每組 3 隊進行單循環賽</p>
                  <p><strong>晉級方式：</strong></p>
                  <ul>
                    <li>各組第一名晉級（5 隊）</li>
                    <li>各組第二名中戰績最佳的 3 隊晉級（外卡）</li>
                    <li>合計 8 隊晉級決賽</li>
                  </ul>
                  <p><strong>時間：</strong>09:00 - 17:00</p>
                </div>
              </div>

              <div className="schedule-section">
                <h3>第二天：單敗淘汰決賽</h3>
                <div className="schedule-box">
                  <table className="schedule-table">
                    <thead>
                      <tr>
                        <th>賽事</th>
                        <th>隊伍數</th>
                        <th>場數</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>八強賽</td>
                        <td>8 隊</td>
                        <td>4 場</td>
                      </tr>
                      <tr>
                        <td>四強賽</td>
                        <td>4 隊</td>
                        <td>2 場</td>
                      </tr>
                      <tr>
                        <td>季軍戰</td>
                        <td>2 隊</td>
                        <td>1 場</td>
                      </tr>
                      <tr>
                        <td>冠軍戰</td>
                        <td>2 隊</td>
                        <td>1 場</td>
                      </tr>
                    </tbody>
                  </table>
                  <p><strong>時間：</strong>09:00 - 17:00</p>
                </div>
              </div>

              <div className="schedule-section">
                <h3>場地規劃</h3>
                <div className="schedule-box">
                  <p><strong>同時進行：</strong>體育館內劃分 2-3 個標準瓶蓋棒球場地</p>
                  <p><strong>設施配置：</strong></p>
                  <ul>
                    <li>大會服務台</li>
                    <li>醫療站（備有冰敷袋、急救箱）</li>
                    <li>各隊休息區</li>
                    <li>觀眾觀賽區</li>
                  </ul>
                </div>
              </div>
            </section>
          )}

          {/* 參賽隊伍 */}
          {activeTab === 'teams' && (
            <section className="section">
              <h2>參賽隊伍</h2>
              
              <div className="teams-section">
                <h3>報名資訊</h3>
                <div className="info-box">
                  <p><strong>參賽隊伍數：</strong>15 支</p>
                  <p><strong>報名單位：</strong>各系系學會或聯隊</p>
                  <p><strong>每隊人數：</strong>5-10 人</p>
                  <p><strong>報名截止：</strong>待公告</p>
                </div>
              </div>

              <div className="teams-section">
                <h3>工作人員招募</h3>
                <div className="info-box">
                  <p><strong>招募人數：</strong>約 20-25 人</p>
                  <p><strong>工作組別：</strong></p>
                  <table className="staff-table">
                    <thead>
                      <tr>
                        <th>組別</th>
                        <th>任務內容</th>
                        <th>人數</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>總召/副召</td>
                        <td>統籌規劃、進度控管、協調與突發狀況處理</td>
                        <td>2 人</td>
                      </tr>
                      <tr>
                        <td>賽務裁判組</td>
                        <td>檢錄、賽程登錄、比分紀錄、裁判</td>
                        <td>8-10 人</td>
                      </tr>
                      <tr>
                        <td>場器組</td>
                        <td>場地佈置、器材管理、場地復原</td>
                        <td>4-6 人</td>
                      </tr>
                      <tr>
                        <td>公關宣傳組</td>
                        <td>宣傳、報名聯繫、贊助洽談、攝影紀錄</td>
                        <td>3-4 人</td>
                      </tr>
                      <tr>
                        <td>機動與醫療組</td>
                        <td>秩序維護、突發狀況支援、醫療協助</td>
                        <td>2-3 人</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="teams-section">
                <h3>獎項設置</h3>
                <div className="awards-box">
                  <div className="award-item">
                    <span className="medal">🥇</span>
                    <p><strong>冠軍：</strong>NT$3,000</p>
                  </div>
                  <div className="award-item">
                    <span className="medal">🥈</span>
                    <p><strong>亞軍：</strong>NT$2,000</p>
                  </div>
                  <div className="award-item">
                    <span className="medal">🥉</span>
                    <p><strong>季軍：</strong>NT$1,000</p>
                  </div>
                  <div className="award-item">
                    <span className="medal">⭐</span>
                    <p><strong>個人獎項：</strong>最佳投手、最佳打者等</p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 行銷策略 */}
          {activeTab === 'marketing' && (
            <section className="section">
              <h2>行銷策略</h2>
              
              <div className="marketing-section">
                <h3>📊 市場分析</h3>
                <div className="analysis-box">
                  <h4>市場規模與機會</h4>
                  <p>國立台北教育大學現有學生約 3,000 人，分布於 10 個系所。校內體育活動參與度逐年提升，學生對新興運動的接受度高。瓶蓋棒球作為低門檻、高趣味的運動形式，具有極大的市場潛力。</p>
                  
                  <h4>目標市場特徵</h4>
                  <table className="analysis-table">
                    <thead>
                      <tr>
                        <th>市場區隔</th>
                        <th>特徵</th>
                        <th>規模</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>主要目標</td>
                        <td>各系系學會、運動性社團</td>
                        <td>~1,500 人</td>
                      </tr>
                      <tr>
                        <td>次要目標</td>
                        <td>一般學生、新生</td>
                        <td>~1,500 人</td>
                      </tr>
                      <tr>
                        <td>潛在參與者</td>
                        <td>教職員、校友</td>
                        <td>~500 人</td>
                      </tr>
                    </tbody>
                  </table>

                  <h4>競爭分析</h4>
                  <p><strong>優勢：</strong>器材成本低、規則簡單易學、無運動傷害風險、場地需求小、適合大規模參與</p>
                  <p><strong>劣勢：</strong>新興運動、知名度低、需要推廣教育</p>
                  <p><strong>機會：</strong>校內體育活動多元化、系際交流需求、新興運動風潮</p>
                  <p><strong>威脅：</strong>傳統運動競爭、學生時間有限、天氣影響（室內場地優勢）</p>
                </div>
              </div>

              <div className="marketing-section">
                <h3>🎯 STP 分析</h3>
                <div className="stp-box">
                  <h4>Segmentation（市場細分）</h4>
                  <ul>
                    <li><strong>按系所：</strong>工程、教育、人文、商業等不同系所</li>
                    <li><strong>按年級：</strong>大一新生、大二至大四學生</li>
                    <li><strong>按性別：</strong>男性、女性、非二元性別</li>
                    <li><strong>按運動興趣：</strong>運動愛好者、休閒運動者、一般學生</li>
                  </ul>

                  <h4>Targeting（目標市場選擇）</h4>
                  <p><strong>主要目標市場：</strong>各系系學會與運動性社團（預期 15 支隊伍）</p>
                  <p><strong>次要目標市場：</strong>一般學生與新生（觀眾與潛在參與者）</p>
                  <p><strong>策略：</strong>透過系學會動員，形成團隊參賽，同時開放觀眾報名支持</p>

                  <h4>Positioning（市場定位）</h4>
                  <p><strong>定位陳述：</strong>「NTUE 瓶蓋棒球賽是校內最具包容性、最低門檻的系際運動盛事，提供全校學生一個展現團隊精神、促進系際交流的平台。」</p>
                  <p><strong>核心價值：</strong>低成本、高參與、零傷害、全包容</p>
                </div>
              </div>

              <div className="marketing-section">
                <h3>📦 4P 行銷組合</h3>
                <div className="four-p-box">
                  <h4>Product（產品）</h4>
                  <div className="p-detail">
                    <p><strong>核心產品：</strong>系際瓶蓋棒球賽事</p>
                    <p><strong>附加價值：</strong></p>
                    <ul>
                      <li>系際交流與友誼建立</li>
                      <li>團隊合作與領導力培養</li>
                      <li>新興運動體驗與學習</li>
                      <li>校園活動參與與歸屬感</li>
                      <li>獎金與獎品激勵</li>
                    </ul>
                  </div>

                  <h4>Price（價格）</h4>
                  <div className="p-detail">
                    <p><strong>參賽費用：</strong>免費（由學生會與體育室補助）</p>
                    <p><strong>觀眾入場：</strong>免費開放</p>
                    <p><strong>定價策略：</strong>滲透定價 - 以零成本吸引最大參與度</p>
                    <p><strong>獎金設置：</strong>冠軍 NT$3,000、亞軍 NT$2,000、季軍 NT$1,000</p>
                  </div>

                  <h4>Place（通路）</h4>
                  <div className="p-detail">
                    <p><strong>主要場地：</strong>國立台北教育大學室內體育館</p>
                    <p><strong>線上通路：</strong>官方網站、社群媒體、LINE 群組</p>
                    <p><strong>報名方式：</strong>線上報名表單、系學會代報</p>
                    <p><strong>資訊傳播：</strong>校內公告、海報、電子郵件、社群媒體</p>
                  </div>

                  <h4>Promotion（推廣）</h4>
                  <div className="p-detail">
                    <p><strong>推廣策略：</strong></p>
                    <ul>
                      <li><strong>廣告宣傳：</strong>校內海報、電子看板、社群媒體廣告</li>
                      <li><strong>公關活動：</strong>校園說明會、試玩體驗活動</li>
                      <li><strong>口碑行銷：</strong>系學會推薦、學生大使宣傳</li>
                      <li><strong>事件行銷：</strong>開幕式、頒獎典禮、直播轉播</li>
                      <li><strong>內容行銷：</strong>官網、部落格、影片教學</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="marketing-section">
                <h3>🔧 執行方式</h3>
                <div className="execution-box">
                  <h4>時間規劃</h4>
                  <table className="timeline-table">
                    <thead>
                      <tr>
                        <th>階段</th>
                        <th>時間</th>
                        <th>主要工作</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>籌備期</td>
                        <td>4 月上旬</td>
                        <td>組織籌委會、制定計畫、申請場地</td>
                      </tr>
                      <tr>
                        <td>宣傳期</td>
                        <td>4 月中旬至 5 月初</td>
                        <td>發佈宣傳物料、舉辦說明會、開放報名</td>
                      </tr>
                      <tr>
                        <td>準備期</td>
                        <td>5 月初至中旬</td>
                        <td>採購器材、場地佈置、工作人員培訓</td>
                      </tr>
                      <tr>
                        <td>舉辦期</td>
                        <td>5 月中旬（週末）</td>
                        <td>分組預賽、決賽、頒獎典禮</td>
                      </tr>
                      <tr>
                        <td>結案期</td>
                        <td>5 月下旬</td>
                        <td>成果統計、感謝狀發放、檢討會議</td>
                      </tr>
                    </tbody>
                  </table>

                  <h4>宣傳策略</h4>
                  <p><strong>第一階段（4 月中旬）：</strong>發佈官方網站、社群媒體頻道、海報宣傳</p>
                  <p><strong>第二階段（4 月下旬）：</strong>舉辦校園說明會、試玩體驗活動、系學會推廣</p>
                  <p><strong>第三階段（5 月初）：</strong>開放線上報名、發送提醒通知、最後衝刺宣傳</p>
                  <p><strong>第四階段（5 月中旬）：</strong>賽事直播、即時更新、社群互動</p>

                  <h4>工作人員分工</h4>
                  <table className="staff-detail-table">
                    <thead>
                      <tr>
                        <th>組別</th>
                        <th>人數</th>
                        <th>主要職責</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>總召/副召</td>
                        <td>2</td>
                        <td>整體統籌、決策、協調、突發狀況處理</td>
                      </tr>
                      <tr>
                        <td>賽務組</td>
                        <td>8-10</td>
                        <td>檢錄、賽程安排、計分、裁判</td>
                      </tr>
                      <tr>
                        <td>場務組</td>
                        <td>4-6</td>
                        <td>場地佈置、器材管理、環境維護</td>
                      </tr>
                      <tr>
                        <td>宣傳組</td>
                        <td>3-4</td>
                        <td>文宣製作、社群媒體、攝影、直播</td>
                      </tr>
                      <tr>
                        <td>醫療組</td>
                        <td>2-3</td>
                        <td>秩序維護、應急醫療、安全管理</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="marketing-section">
                <h3>💰 預算與效益分析</h3>
                <div className="budget-analysis-box">
                  <h4>詳細預算表</h4>
                  <table className="detailed-budget-table">
                    <thead>
                      <tr>
                        <th>項目</th>
                        <th>單位</th>
                        <th>數量</th>
                        <th>單價</th>
                        <th>小計</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td colSpan={5}><strong>器材費用</strong></td>
                      </tr>
                      <tr>
                        <td>瓶蓋棒球套組</td>
                        <td>套</td>
                        <td>3</td>
                        <td>NT$400</td>
                        <td>NT$1,200</td>
                      </tr>
                      <tr>
                        <td>全壘打牆架</td>
                        <td>組</td>
                        <td>2</td>
                        <td>NT$400</td>
                        <td>NT$800</td>
                      </tr>
                      <tr>
                        <td colSpan={5}><strong>場地佈置費用</strong></td>
                      </tr>
                      <tr>
                        <td>標線膠帶、標誌</td>
                        <td>式</td>
                        <td>1</td>
                        <td>NT$1,500</td>
                        <td>NT$1,500</td>
                      </tr>
                      <tr>
                        <td>帳篷、座椅租賃</td>
                        <td>式</td>
                        <td>1</td>
                        <td>NT$1,500</td>
                        <td>NT$1,500</td>
                      </tr>
                      <tr>
                        <td colSpan={5}><strong>獎金與獎品</strong></td>
                      </tr>
                      <tr>
                        <td>冠軍獎金</td>
                        <td>式</td>
                        <td>1</td>
                        <td>NT$3,000</td>
                        <td>NT$3,000</td>
                      </tr>
                      <tr>
                        <td>亞軍獎金</td>
                        <td>式</td>
                        <td>1</td>
                        <td>NT$2,000</td>
                        <td>NT$2,000</td>
                      </tr>
                      <tr>
                        <td>季軍獎金</td>
                        <td>式</td>
                        <td>1</td>
                        <td>NT$1,000</td>
                        <td>NT$1,000</td>
                      </tr>
                      <tr>
                        <td>個人獎品（獎狀、紀念品）</td>
                        <td>份</td>
                        <td>30</td>
                        <td>NT$100</td>
                        <td>NT$3,000</td>
                      </tr>
                      <tr>
                        <td colSpan={5}><strong>文宣與印刷</strong></td>
                      </tr>
                      <tr>
                        <td>海報設計與印刷</td>
                        <td>張</td>
                        <td>100</td>
                        <td>NT$10</td>
                        <td>NT$1,000</td>
                      </tr>
                      <tr>
                        <td>報名表單與規則冊</td>
                        <td>份</td>
                        <td>200</td>
                        <td>NT$5</td>
                        <td>NT$1,000</td>
                      </tr>
                      <tr>
                        <td colSpan={5}><strong>行政與雜支</strong></td>
                      </tr>
                      <tr>
                        <td>飲料與點心</td>
                        <td>式</td>
                        <td>1</td>
                        <td>NT$1,500</td>
                        <td>NT$1,500</td>
                      </tr>
                      <tr>
                        <td>醫療用品與急救箱</td>
                        <td>式</td>
                        <td>1</td>
                        <td>NT$500</td>
                        <td>NT$500</td>
                      </tr>
                      <tr>
                        <td>其他雜支</td>
                        <td>式</td>
                        <td>1</td>
                        <td>NT$1,000</td>
                        <td>NT$1,000</td>
                      </tr>
                      <tr className="total-row">
                        <td colSpan={4}><strong>總計</strong></td>
                        <td><strong>NT$23,500</strong></td>
                      </tr>
                    </tbody>
                  </table>

                  <h4>預期效益評估</h4>
                  <div className="benefits-detail">
                    <p><strong>參與人數效益：</strong></p>
                    <ul>
                      <li>直接參與者（運動員）：75 人（15 支隊伍 × 5 人）</li>
                      <li>工作人員：20-25 人</li>
                      <li>預期觀眾：200-300 人</li>
                      <li>總接觸人數：295-400 人</li>
                    </ul>

                    <p><strong>品牌效益：</strong></p>
                    <ul>
                      <li>提升校內體育活動多元性</li>
                      <li>建立 NTUE 瓶蓋棒球品牌</li>
                      <li>增強學生對校園活動的參與度</li>
                      <li>提升學生會與體育室的知名度</li>
                    </ul>

                    <p><strong>社交效益：</strong></p>
                    <ul>
                      <li>促進系際學生交流與友誼</li>
                      <li>增強班級與系所凝聚力</li>
                      <li>建立校園運動文化</li>
                      <li>提升學生歸屬感與滿意度</li>
                    </ul>

                    <p><strong>教育效益：</strong></p>
                    <ul>
                      <li>推廣新興運動知識</li>
                      <li>培養學生領導力與團隊合作精神</li>
                      <li>提升體育素養與運動習慣</li>
                      <li>建立包容性運動文化</li>
                    </ul>

                    <p><strong>投資回報率（ROI）：</strong></p>
                    <p>預算投入 NT$23,500 可獲得 295-400 人次的參與與接觸，平均每人次成本約 NT$59-79，相比其他校園活動具有高性價比。同時帶來的品牌、社交與教育效益無法用金錢衡量，但對校園文化建設具有長期價值。</p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* SMART 目標設定 */}
          {activeTab === 'smart' && (
            <section className="section">
              <h2>目標設定 (SMART 分析)</h2>
              
              <div className="smart-intro">
                <p>本次活動使用 <strong>SMART 分析框架</strong>來定義明確、可測量、可達成、相關且有時間限制的目標。這些目標將成為活動成功的衡量標準。</p>
              </div>

              <div className="smart-section">
                <h3>🎯 主要目標</h3>
                <div className="smart-goal-box">
                  <div className="smart-item">
                    <h4>🎯 目標 1: 提高參賽隊伍數</h4>
                    <table className="smart-table">
                      <tbody>
                        <tr>
                          <td><strong>Specific (具體)</strong></td>
                          <td>學校內各系所組成的系際隊伍參賽數量</td>
                        </tr>
                        <tr>
                          <td><strong>Measurable (可測量)</strong></td>
                          <td>目標: 15 支隊伍、最低 75 名運動員</td>
                        </tr>
                        <tr>
                          <td><strong>Achievable (可達成)</strong></td>
                          <td>校內 10 個系所、每系至少 1-2 支隊伍、學生參與度高</td>
                        </tr>
                        <tr>
                          <td><strong>Relevant (相關)</strong></td>
                          <td>提高校內体育活動參與率、促進系際交流</td>
                        </tr>
                        <tr>
                          <td><strong>Time-bound (時間限制)</strong></td>
                          <td>2026 年 5 月 15-16 日、報名截止 5 月 10 日</td>
                        </tr>
                      </tbody>
                    </table>
                    <p className="smart-note"><strong>預期成果:</strong> 提高校內系際体育活動參與率 30%以上、各系所至少 1 支隊伍參賽</p>
                  </div>

                  <div className="smart-item">
                    <h4>📊 目標 2: 提高觀眾參與人數</h4>
                    <table className="smart-table">
                      <tbody>
                        <tr>
                          <td><strong>Specific (具體)</strong></td>
                          <td>學校全体學生觀看比賽的人數</td>
                        </tr>
                        <tr>
                          <td><strong>Measurable (可測量)</strong></td>
                          <td>目標: 每場比賽平均 50-100 名觀眾</td>
                        </tr>
                        <tr>
                          <td><strong>Achievable (可達成)</strong></td>
                          <td>室內體育館容量大、免費入場、宣傳到位</td>
                        </tr>
                        <tr>
                          <td><strong>Relevant (相關)</strong></td>
                          <td>提高校內活動知名度、促進學生參與</td>
                        </tr>
                        <tr>
                          <td><strong>Time-bound (時間限制)</strong></td>
                          <td>2026 年 5 月 15-16 日两天賽事期間</td>
                        </tr>
                      </tbody>
                    </table>
                    <p className="smart-note"><strong>預期成果:</strong> 總觀眾數 200-300 人、每場平均平满率 70% 以上</p>
                  </div>

                  <div className="smart-item">
                    <h4>🌟 目標 3: 提高學生滋满度</h4>
                    <table className="smart-table">
                      <tbody>
                        <tr>
                          <td><strong>Specific (具體)</strong></td>
                          <td>參賽者對活動的滿意度評分</td>
                        </tr>
                        <tr>
                          <td><strong>Measurable (可測量)</strong></td>
                          <td>目標: 满意度 4.0/5.0 以上、回覆率 80%</td>
                        </tr>
                        <tr>
                          <td><strong>Achievable (可達成)</strong></td>
                          <td>活動組織完善、場地設施不錯、工作人員經驗足</td>
                        </tr>
                        <tr>
                          <td><strong>Relevant (相關)</strong></td>
                          <td>反映活動質量、提高學生滋满度是長期成功的閥鍵</td>
                        </tr>
                        <tr>
                          <td><strong>Time-bound (時間限制)</strong></td>
                          <td>活動結束後 1 週內完成满意度調查</td>
                        </tr>
                      </tbody>
                    </table>
                    <p className="smart-note"><strong>預期成果:</strong> 統計满意度 4.2/5.0 以上、回覆率 85%以上</p>
                  </div>

                  <div className="smart-item">
                    <h4>🎭 目標 4: 提高校園品牌知名度</h4>
                    <table className="smart-table">
                      <tbody>
                        <tr>
                          <td><strong>Specific (具體)</strong></td>
                          <td>學校內學生對 NTUE 瓶蓋棒球賽的認知度</td>
                        </tr>
                        <tr>
                          <td><strong>Measurable (可測量)</strong></td>
                          <td>目標: 學生認知率從 10% 提高至 60%</td>
                        </tr>
                        <tr>
                          <td><strong>Achievable (可達成)</strong></td>
                          <td>完整的宣傳計畫、多渠道推廣、社群媒體推動</td>
                        </tr>
                        <tr>
                          <td><strong>Relevant (相關)</strong></td>
                          <td>提高校園品牌件、促進後續活動參與</td>
                        </tr>
                        <tr>
                          <td><strong>Time-bound (時間限制)</strong></td>
                          <td>事前宣傳 1 個月、事中宣傳、事後追蹤</td>
                        </tr>
                      </tbody>
                    </table>
                    <p className="smart-note"><strong>預期成果:</strong> 活動結束後認知率提高至 60-70%</p>
                  </div>

                  <div className="smart-item">
                    <h4>🤝 目標 5: 促進系際交流與凝聚力</h4>
                    <table className="smart-table">
                      <tbody>
                        <tr>
                          <td><strong>Specific (具體)</strong></td>
                          <td>提高不同系所學生之間的交流機會</td>
                        </tr>
                        <tr>
                          <td><strong>Measurable (可測量)</strong></td>
                          <td>目標: 15 支隊伍、每支隊伍最少 5 人、系際交流機會</td>
                        </tr>
                        <tr>
                          <td><strong>Achievable (可達成)</strong></td>
                          <td>系學會主動組隊、賽事設計便於交流</td>
                        </tr>
                        <tr>
                          <td><strong>Relevant (相關)</strong></td>
                          <td>校內所有系所的主要活動目標之一</td>
                        </tr>
                        <tr>
                          <td><strong>Time-bound (時間限制)</strong></td>
                          <td>2026 年 5 月 15-16 日、活動結束後一個月後上传成果統計</td>
                        </tr>
                      </tbody>
                    </table>
                    <p className="smart-note"><strong>預期成果:</strong> 100% 的系所有隊伍參賽、系際之間建立新的交流關係</p>
                  </div>
                </div>
              </div>

              <div className="smart-section">
                <h3>📈 次要目標</h3>
                <div className="smart-secondary-box">
                  <div className="smart-item">
                    <h4>🎮 目標 6: 提高新興運動認知</h4>
                    <p><strong>Specific:</strong> 學校內學生對瓶蓋棒球的認知</p>
                    <p><strong>Measurable:</strong> 目標認知率從 5% 提高至 50%、參賽者學會率 95%</p>
                    <p><strong>Achievable:</strong> 提供試玩體驗、規則說明會、線上教学視頻</p>
                    <p><strong>Relevant:</strong> 推廣新興運動是活動的核心目標</p>
                    <p><strong>Time-bound:</strong> 事前 1 個月、事中寶時、事後追蹤</p>
                  </div>

                  <div className="smart-item">
                    <h4>💰 目標 7: 提高經治效率</h4>
                    <p><strong>Specific:</strong> 活動預算控制在 NT$23,500 以內</p>
                    <p><strong>Measurable:</strong> 目標預算余額 0-10%、平均每人成本 NT$59-79</p>
                    <p><strong>Achievable:</strong> 詳細的預算管理、供應商比價、每週活動追蹤</p>
                    <p><strong>Relevant:</strong> 確保活動的經治可持續性</p>
                    <p><strong>Time-bound:</strong> 活動前完成預算實执、結束後 2 週內經治統計</p>
                  </div>

                  <div className="smart-item">
                    <h4>🌟 目標 8: 提高工作人員滴止率</h4>
                    <p><strong>Specific:</strong> 工作人員的出師率和滿意度</p>
                    <p><strong>Measurable:</strong> 目標出師率 95%、滿意度 4.0/5.0 以上</p>
                    <p><strong>Achievable:</strong> 充分的培訓、清晰的工作分工、適當的感謝種子</p>
                    <p><strong>Relevant:</strong> 工作人員是活動成功的閥鍵</p>
                    <p><strong>Time-bound:</strong> 活動前 2 週完成培訓、結束後種子發放</p>
                  </div>
                </div>
              </div>

              <div className="smart-section">
                <h3>📉 目標管理与追蹤</h3>
                <div className="tracking-box">
                  <h4>目標追蹤表</h4>
                  <table className="tracking-table">
                    <thead>
                      <tr>
                        <th>目標</th>
                        <th>目標值</th>
                        <th>追蹤時間</th>
                        <th>追蹤方式</th>
                        <th>責任人</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>參賽隊數</td>
                        <td>15 支</td>
                        <td>報名截止日</td>
                        <td>報名系統計</td>
                        <td>賽務組</td>
                      </tr>
                      <tr>
                        <td>觀眾人數</td>
                        <td>200-300 人</td>
                        <td>比賽結束後</td>
                        <td>場地計數、客流統計</td>
                        <td>場務組</td>
                      </tr>
                      <tr>
                        <td>满意度</td>
                        <td>4.0/5.0 以上</td>
                        <td>活動結束後 1 週</td>
                        <td>線上满意度調查</td>
                        <td>公關組</td>
                      </tr>
                      <tr>
                        <td>品牌認知率</td>
                        <td>60% 以上</td>
                        <td>活動前中後</td>
                        <td>社群媒體設調、接觸統計</td>
                        <td>宣傳組</td>
                      </tr>
                      <tr>
                        <td>系際交流機會</td>
                        <td>100% 隊伍參賽</td>
                        <td>活動結束後 1 個月</td>
                        <td>成果統計表、事後追蹤</td>
                        <td>總召</td>
                      </tr>
                      <tr>
                        <td>預算控制</td>
                        <td>NT$23,500 以內</td>
                        <td>每週更新</td>
                        <td>支出追蹤表、每週報告</td>
                        <td>賽務組</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="smart-section">
                <h3>📊 目標成功標準</h3>
                <div className="success-criteria-box">
                  <p><strong>活動成功的評判標準：</strong></p>
                  <ul>
                    <li><strong>參賽標準：</strong>至少 15 支隊伍、每支隊伍最少 5 人、總計 75 人以上參賽</li>
                    <li><strong>觀眾標準：</strong>每場比賽平均觀眾 50 人以上，總觀眾 200 人以上</li>
                    <li><strong>满意度標準：</strong>參賽者满意度 4.0/5.0 以上、統計回覆率 80% 以上</li>
                    <li><strong>品牌標準：</strong>學校內認知率提高至 60% 以上</li>
                    <li><strong>系際標準：</strong>100% 的系所有隊伍參賽、系際之間建立了新的交流關係</li>
                    <li><strong>預算標準：</strong>實际支出控制在 NT$23,500 以內、不超支 10%</li>
                    <li><strong>人事標準：</strong>工作人員出師率 95% 以上、滿意度 4.0/5.0 以上</li>
                  </ul>
                </div>
              </div>
            </section>
          )}

          {/* 聯絡我們 */}
          {activeTab === 'contact' && (
            <section className="section">
              <h2>聯絡我們</h2>
              
              <div className="contact-section">
                <h3>主辦單位</h3>
                <div className="contact-box">
                  <p><strong>國立台北教育大學學生會 / 體育室</strong></p>
                  <p>📍 地點：國立台北教育大學校園內</p>
                  <p>📧 電子郵件：待公告</p>
                  <p>📱 聯絡電話：待公告</p>
                </div>
              </div>

              <div className="contact-section">
                <h3>預算概況</h3>
                <div className="budget-box">
                  <table className="budget-table">
                    <thead>
                      <tr>
                        <th>項目</th>
                        <th>預估金額</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>器材費用</td>
                        <td>NT$2,000</td>
                      </tr>
                      <tr>
                        <td>場地佈置</td>
                        <td>NT$3,000</td>
                      </tr>
                      <tr>
                        <td>獎金與獎品</td>
                        <td>NT$8,000</td>
                      </tr>
                      <tr>
                        <td>文宣與印刷</td>
                        <td>NT$2,000</td>
                      </tr>
                      <tr>
                        <td>行政與雜支</td>
                        <td>NT$3,000</td>
                      </tr>
                      <tr className="total-row">
                        <td><strong>總計</strong></td>
                        <td><strong>NT$23,500</strong></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="contact-section">
                <h3>預期效益</h3>
                <div className="benefits-box">
                  <div className="benefit-item">
                    <h4>🎯 推廣新興運動</h4>
                    <p>將低門檻、高趣味的瓶蓋棒球引入校園，讓更多學生體驗棒球運動的魅力。</p>
                  </div>
                  <div className="benefit-item">
                    <h4>🤝 促進系際交流</h4>
                    <p>透過 15 支系際隊伍的切磋，打破系所藩籬，增進校內學生的友誼與凝聚力。</p>
                  </div>
                  <div className="benefit-item">
                    <h4>🏢 活化體育館空間</h4>
                    <p>充分利用室內體育館資源，舉辦不受天候影響的新型態室內體育賽事。</p>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>

      {/* 頁腳 */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 國立台北教育大學系際瓶蓋棒球賽 | 由學生會與體育室主辦</p>
          <p>📍 國立台北教育大學室內體育館 | 🧢 一起來打瓶蓋棒球！</p>
        </div>
      </footer>
    </div>
  )
}

export default App
