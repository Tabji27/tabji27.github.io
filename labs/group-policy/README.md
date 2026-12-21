# Same PC, two users, different access

**Joel Elisha Tabji | Tabji27 | Windows Server 2022, Windows 11 and Oracle VirtualBox**

[Read the portfolio report](https://tabji27.github.io/group-policy.html)

I tested what happens to Control Panel access when an employee changes departments. I kept the workstation and the account the same, changed the account’s organizational unit (OU), then reversed the change.

## What I found

The existing Disable Control Panel GPO had an active link to the IT Support OU. Its settings report was empty. I enabled **Prohibit access to Control Panel and PC settings** under User Configuration → Policies → Administrative Templates → Control Panel. I kept the existing Authenticated Users filter.

| Account and stage | User GPO reported | Control Panel |
| --- | --- | --- |
| IT Support account | Disable Control Panel | Blocked |
| Finance account before transfer | None | Opened |
| Finance account moved to IT Support, before manual refresh | Not checked at this stage | Opened |
| Same account after refresh | Disable Control Panel | Blocked |
| Same account returned to Finance and refreshed | None | Opened |

## Reproduce in a test domain

1. Use two standard test accounts in separate OUs and a domain joined workstation. Scope the policy to the lab OU only.
2. Check the GPO link, filter and actual setting. Sign in with each account and try opening Control Panel with `control`.
3. On the client, run `whoami` and `gpresult /r /scope user`. Record the OU and applied user policies.
4. Move the Finance test account into IT Support. In its existing client session, run `gpupdate /target:user /force`. Close and reopen Control Panel.
5. Run `gpresult /r /scope user` again. Compare the OU, processing time and applied GPOs with the earlier output.

## Rollback and lesson

I moved the account back to Finance and repeated the refresh and checks. Access returned without a restart or an edit to the shared GPO. The original IT account was tested before the transfer only.

The old command output stayed on screen after the refresh. Running a fresh report explained why Control Panel could open while an older report still showed the restriction.

The public report omits account identifiers and original lab screenshots.