export default function Features() {
  return (
    <section id="features">
      <div className="py-24 sm:py-32">
        <p className="mx-auto mt-2 max-w-3xl text-center text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl">
          My Experience
        </p>
        <div className="mt-10 grid gap-4 sm:mt-16 lg:grid-cols-3 lg:grid-rows-2">

          {/* Card 1 - Amadeus */}
          <div className="relative max-lg:row-start-1">
            <div className="absolute inset-px rounded-lg bg-gray-900 max-lg:rounded-t-4xl" />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-t-[calc(2rem+1px)]">
              <div className="px-8 pt-8 sm:px-10 sm:pt-10">
                <p className="mt-2 text-lg font-medium tracking-tight text-white max-lg:text-center">
                  Senior Software QA Engineer @ Amadeus
                </p>
                <p className="mt-2 max-w-lg text-sm/6 text-gray-300 max-lg:text-center">
                  July 2024 — Present
                </p>
                <p className="mt-2 max-w-lg text-sm/6 text-gray-300 max-lg:text-center">
                  • Designed, implemented, and executed test plans to ensure the quality and reliability of travel and hospitality software solutions. <br />
                  • Developed automated and manual testing strategies to optimize test coverage and efficiency. <br />
                  • Setting up the Automation environment from scratch using Playwright. <br />
                  • Utilized tools such as Playwright, Cucumber, Python, Postman, Jenkins, GithubActions.<br />
                  • Collaborated with cross-functional teams, including developers and product managers, to identify, analyze, and resolve defects.<br />
                  • Ensured compliance with industry standards and best practices in software quality assurance.<br />
                  • Contributed to continuous improvement initiatives by refining testing methodologies and tools.<br />
                  • Worked with Agile and Scrum methodologies to accomplish project milestones and meet demanding timelines.<br />
                  • Documents, Tracking and reporting software defects on JIRA.<br />
                </p>
              </div>
              <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/10 max-lg:rounded-t-4xl" />
            </div>
          </div>

          {/* Card 2 - Contentsquare */}
          <div className="relative max-lg:row-start-1">
            <div className="absolute inset-px rounded-lg bg-gray-900 max-lg:rounded-t-4xl" />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-t-[calc(2rem+1px)]">
              <div className="px-8 pt-8 sm:px-10 sm:pt-10">
                <p className="mt-2 text-lg font-medium tracking-tight text-white max-lg:text-center">
                  QA Automation Engineer @ Contentsquare
                </p>
                <p className="mt-2 max-w-lg text-sm/6 text-gray-300 max-lg:text-center">
                  December 2022 — June 2024
                </p>
                <p className="mt-2 max-w-lg text-sm/6 text-gray-300 max-lg:text-center">
                  • Tested software products using innovative development procedures and industry automation principles. <br />
                  • Wrote and updated manual test cases for team use, maintaining optimal organization for maximum productivity. <br />
                  • Completed unit and regression tests on software and individual modules. <br />
                  • Worked with Agile and Scrum methodologies to accomplish project milestones and meet demanding timelines.<br />
                  • Created and submitted detailed bug reports about anomalies encountered in builds.<br />
                  • Ran automation scripts using JS to maintain organizational efficiency.<br />
                  • Automated functional and regression testing approaches to streamline software production.<br />
                  • Tracked software bugs and detailed information regarding findings and resolution techniques in documentation.<br />
                </p>
              </div>
              <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/10 max-lg:rounded-t-4xl" />
            </div>
          </div>

          {/* Card 3 - [Replace this with your third job] */}
          <div className="relative max-lg:row-start-1">
            <div className="absolute inset-px rounded-lg bg-gray-900 max-lg:rounded-t-4xl" />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-t-[calc(2rem+1px)]">
              <div className="px-8 pt-8 sm:px-10 sm:pt-10">
                <p className="mt-2 text-lg font-medium tracking-tight text-white max-lg:text-center">
                  [Third Job Title] @ [Third Company]
                </p>
                <p className="mt-2 max-w-lg text-sm/6 text-gray-300 max-lg:text-center">
                  [Date Range]
                </p>
                <p className="mt-2 max-w-lg text-sm/6 text-gray-300 max-lg:text-center">
                  • [First bullet point]<br />
                  • [Second bullet point]<br />
                  • [Third bullet point]<br />
                </p>
              </div>
              <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/10 max-lg:rounded-t-4xl" />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}



// export default function Features() {
//   return (
//     <section id="features">
//       <div className=" py-24 sm:py-32">
//         {/* <div className="mx-auto max-w-8xl px-6 lg:max-w-8xl lg:px-8"> */}
//           <p className="mx-auto mt-2 max-w-3xl text-center text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl">
//             My Experience
//           </p>
//           <div className="mt-10 grid gap-4 sm:mt-16 lg:grid-cols-3 lg:grid-rows-2">

//             <div className="relative max-lg:row-start-1">
//               <div className="absolute inset-px rounded-lg bg-gray-900 max-lg:rounded-t-4xl" />
//               <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-t-[calc(2rem+1px)]">
//                 <div className="px-8 pt-8 sm:px-10 sm:pt-10">
//                   <p className="mt-2 text-lg font-medium tracking-tight text-white max-lg:text-center">
//                     Senior Software QA Engineer @ Amadeus
//                   </p>
//                   <p className="mt-2 max-w-lg text-sm/6 text-gray-300 max-lg:text-center">
//                     July 2024 — Present
//                   </p>
//                   <p className="mt-2 max-w-lg text-sm/6 text-gray-300 max-lg:text-center">
//                     • Designed, implemented, and executed test plans to ensure the quality and reliability of travel and hospitality software solutions. <br />
//                     • Developed automated and manual testing strategies to optimize test coverage and efficiency. <br />
//                     • Setting up the Automation environment from scratch using Playwright. <br />
//                     • Utilized tools such as Playwright, Cucumber, Python, Postman, Jenkins, GithubActions.<br />
//                     • Collaborated with cross-functional teams, including developers and product managers, to identify, analyze, and resolve defects.<br />
//                     • Ensured compliance with industry standards and best practices in software quality assurance.<br />
//                     • Contributed to continuous improvement initiatives by refining testing methodologies and tools.<br />
//                     • Worked with Agile and Scrum methodologies to accomplish project milestones and meet demanding timelines.<br />
//                     • Documents, Tracking and reporting software defects on JIRA.<br />
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="relative max-lg:row-start-1">
//               <div className="absolute inset-px rounded-lg bg-gray-900 max-lg:rounded-t-4xl" />
//               <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-t-[calc(2rem+1px)]">
//                 <div className="px-8 pt-8 sm:px-10 sm:pt-10">
//                   <p className="mt-2 text-lg font-medium tracking-tight text-white max-lg:text-center">
//                     QA Automation Engineer @ Contentsquare
//                   </p>
//                   <p className="mt-2 max-w-lg text-sm/6 text-gray-300 max-lg:text-center">
//                     December 2022 — June 2024
//                   </p>
//                   <p className="mt-2 max-w-lg text-sm/6 text-gray-300 max-lg:text-center">
//                     • Tested software products using innovative development procedures and industry automation principles. <br />
//                     • Wrote and updated manual test cases for team use, maintaining optimal organization for maximum productivity. <br />
//                     • Completed unit and regression tests on software and individual modules. <br />
//                     • Worked with Agile and Scrum methodologies to accomplish project milestones and meet demanding timelines.<br />
//                     • Created and submitted detailed bug reports about anomalies encountered in builds.<br />
//                     • Ran automation scripts using JS to maintain organizational efficiency.<br />
//                     • Automated functional and regression testing approaches to streamline software production.<br />
//                     • Tracked software bugs and detailed information regarding findings and resolution techniques in documentation.<br />
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="relative max-lg:row-start-1">
//               <div className="absolute inset-px rounded-lg bg-gray-900 max-lg:rounded-t-4xl" />
//               <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-t-[calc(2rem+1px)]">
//                 <div className="px-8 pt-8 sm:px-10 sm:pt-10">
//                   <p className="mt-2 text-lg font-medium tracking-tight text-white max-lg:text-center">Senior Software QA Engineer @ Amadeus</p>
//                   <p className="mt-2 max-w-lg text-sm/6 text-gray-300 max-lg:text-center">
//                     July 2024 — Present
//                   </p>
//                   <p className="mt-2 max-w-lg text-sm/6 text-gray-300 max-lg:text-center">
//                     • Designed and maintained scalable UI and API test automation frameworks<br />
//                     • Integrated automated tests into CI/CD pipelines to improve release confidence<br />
//                     • Collaborated closely with developers to shift quality earlier in the SDLC<br />
//                     • Improved test reliability and reduced flaky test rates across teams
//                   </p>
//                 </div>
//                 <div className="flex flex-1 items-center justify-center px-8 max-lg:pt-10 max-lg:pb-12 sm:px-10 lg:pb-2">
//                   <img
//                     alt=""
//                     src="https://tailwindcss.com/plus-assets/img/component-images/bento-03-performance.png"
//                     className="w-full max-lg:max-w-xs"
//                   />
//                 </div>
//               </div>
//               <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/10 max-lg:rounded-t-4xl" />
//             </div>

//           </div>
//         {/* </div> */}
//       </div>
//     </section>
//   )
// }