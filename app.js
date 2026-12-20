const projects = {
 ad:{title:"Active Directory home lab",label:"SYSTEMS · LAB PROJECT",description:"A virtual Windows domain environment built to understand how organizational computers, identities and network services work together.",tasks:["Created Windows Server 2022 and Windows 11 virtual machines in VirtualBox.","Installed Active Directory Domain Services and configured the domain controller.","Configured DNS forward and reverse lookup zones, tested name resolution and joined the Windows 11 client to the domain.","Verified a DHCP reservation and checked applied Group Policy on the client.","Moved both machines to a shared VirtualBox NAT Network and verified external connectivity."],tools:"Windows Server 2022, Windows 11, Active Directory, DNS, VirtualBox",learning:"Domain joining, DNS troubleshooting, virtual network configuration and the relationship between identity and infrastructure."},
 bi:{title:"Real estate performance reporting",label:"DATA ANALYSIS · WORKPLACE PROJECT",description:"Operational reporting that helps management understand property sales, customer collections, outstanding balances and overall performance. The cover graphic is illustrative and does not display confidential company figures.",tasks:["Cleaned and organized real estate transaction and customer data.","Created measures for revenue, payments received, outstanding balances and payment completion.","Developed monthly and quarterly reporting views and identified high-performing products and salespeople.","Used dashboards and reports to communicate trends and management KPIs."],tools:"Power BI, Excel, SQL Server, Microsoft Dynamics NAV 2018",learning:"Data preparation, KPI design, dashboard development and communication of business performance."},
 aws:{title:"Windows Server on AWS",label:"CLOUD · LAB PROJECT",description:"A hands-on cloud lab using a Windows Server EC2 instance to explore server configuration, domain services and remote access.",tasks:["Created an AWS EC2 Windows Server instance.","Promoted the server to a domain controller and configured its DNS zones.","Tested domain name resolution and investigated DNS configuration warnings.","Configured OpenSSH and investigated remote connection issues using security groups and connection tests."],tools:"AWS EC2, Windows Server, Active Directory, DNS, OpenSSH, PowerShell",learning:"Cloud-hosted server administration, remote connectivity, DNS troubleshooting and the importance of controlled network access."},
 hr:{title:"Searchable employee directory",label:"DATA ANALYSIS · PROTOTYPE",description:"A practical Excel prototype designed to help HR find employee information and display a corresponding photo without manually searching the entire data sheet.",tasks:["Planned an employee data collection form and central Excel dataset.","Built a searchable lookup view using dummy employee information.","Tested formula references across worksheets and linked the photo display to the selected employee.","Documented the workflow for future use with authorized HR data."],tools:"Excel, Google Forms workflow, lookup formulas, linked picture references",learning:"Lookup logic, cross-sheet references, practical workflow design and responsible handling of employee information."},
 recovery:{"title":"Windows startup failure and data recovery","label":"SYSTEMS · WORKPLACE PROJECT","description":"An Acer laptop repeatedly entered Preparing Automatic Repair. I investigated the startup failure and prioritized preserving the owner’s documents before attempting repairs. The diagnosis pointed to a failing internal drive.","tasks":["Checked the BIOS and boot menu to confirm the internal drive was detected and investigate the installation USB.","Opened the Windows Recovery Environment and identified the Windows and backup volumes using DiskPart.","Used Robocopy to preserve user documents. One documented copy reported 120 files, 73.30 MB and zero failures.","Checked the startup repair log and drive status. The log reported a bad hard disk, and WMIC returned Pred Fail.","Documented the remaining steps for backup verification, drive replacement, Windows installation and file restoration; startup restoration was not confirmed."],"tools":"Windows Recovery Environment, BIOS/UEFI, DiskPart, Robocopy, Command Prompt, startup repair logs, WMIC","learning":"Protect important data first, confirm physical storage health using multiple diagnostic findings, and distinguish completed recovery steps from pending repair."},
 network:{"title":"VirtualBox network configuration","label":"NETWORKING · LAB PROJECT","description":"A continuation of my Active Directory home lab. Both virtual machines could communicate on an internal network but could not reach external services. I migrated them to a shared NAT Network while preserving the existing domain configuration.","tasks":["Created TabTech-NAT on the existing 192.168.10.0/24 subnet, disabled VirtualBox DHCP and migrated both machines while keeping their MAC addresses.","Configured the server default route and distributed the gateway through Windows Server DHCP option 003.","Updated DNS forwarders without changing the client’s domain DNS server.","Verified server and client IP connectivity, external TCP port 443, DNS resolution, the DHCP reservation and the domain secure channel.","Configured and verified time synchronisation. Browser and application access, the client time zone policy and an abnormal DHCP lease date remained to be investigated."],"tools":"Oracle VirtualBox, Windows Server 2022, Windows 11, IPv4, NAT, DHCP, DNS, Active Directory, PowerShell, NTP","learning":"Troubleshoot routing, DNS and DHCP independently, preserve domain identity during network changes, and verify the actual result of each configuration step."}
};
const dialog = document.querySelector("#project-modal");
let opener;
function displayProject(key, trigger) {
 const p = projects[key]; if (!p) return;
 opener = trigger;
 const report = document.querySelector("#lab-link");
 const reports = {ad:["active-directory.html","Read the lab report with 5 screenshots ↗"],aws:["aws-ec2.html","Read the AWS lab report ↗"],recovery:["acer-recovery.html","Read the recovery case study ↗"],network:["virtualbox-network.html","Read the networking lab report ↗"]};
 report.hidden = !reports[key];
 if (reports[key]) [report.href, report.textContent] = reports[key];
 document.querySelector("#modal-label").textContent = p.label;
 document.querySelector("#modal-title").textContent = p.title;
 document.querySelector("#modal-description").textContent = p.description;
 const ul = document.querySelector("#modal-tasks"); ul.replaceChildren();
 p.tasks.forEach(t=>{const li=document.createElement("li");li.textContent=t;ul.append(li)});
 document.querySelector("#modal-tools").textContent=p.tools;
 document.querySelector("#modal-learning").textContent=p.learning;
 dialog.showModal();document.body.style.overflow="hidden";
}
document.querySelectorAll("[data-project]").forEach(button=>button.addEventListener("click",()=>displayProject(button.dataset.project,button)));
document.querySelector("#close-modal").addEventListener("click",()=>dialog.close());
document.querySelector("#done-modal").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener("close",()=>{document.body.style.overflow="";opener?.focus()});
const filters = [...document.querySelectorAll("[data-filter]")];
filters.forEach(button=>button.addEventListener("click",()=>{
 filters.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
 document.querySelectorAll(".project").forEach(p=>p.hidden=button.dataset.filter!=="all"&&p.dataset.category!==button.dataset.filter);
}));
const menu=document.querySelector(".menu-button"),nav=document.querySelector("#main-nav");
function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
window.matchMedia("(min-width:651px)").addEventListener("change",e=>{if(e.matches)closeMenu()});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    closeMenu();
    menu.focus();
  }
});
function dismissOutsideMenu(event) {
  if (nav.classList.contains("open") && !nav.contains(event.target) && !menu.contains(event.target)) {
    closeMenu();
  }
}
document.addEventListener("focusin", dismissOutsideMenu);
document.addEventListener("pointerdown", dismissOutsideMenu);
