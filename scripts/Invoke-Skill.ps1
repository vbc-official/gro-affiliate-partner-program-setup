<#
.SYNOPSIS
PowerShell runner for standalone skill repository gro-affiliate-partner-program-setup.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/gro-affiliate-partner-program-setup'
)

$ErrorActionPreference = 'Stop'
$SkillId = '342'
$SkillSlug = 'gro-affiliate-partner-program-setup'
$RepoUrl = 'https://github.com/vbc-official/gro-affiliate-partner-program-setup.git'

$RequiredInputs = @(
    @{ Field = 'Margin & LTV Constraints'; Detail = 'Gross margin %, average refund/chargeback rate, and maximum allowable CPA.' },
    @{ Field = 'Affiliate Platform'; Detail = 'Tracking software (Impact, PartnerStack, FirstPromoter, Rewardful, CJ) and cookie window.' },
    @{ Field = 'Target Partner Mix'; Detail = 'Desired ratio of content/SEO bloggers, YouTube reviewers, B2B agencies, and loyalty/coupon partners.' },
    @{ Field = 'Brand-Bidding & Compliance Rules'; Detail = 'List of protected brand trademarks, prohibited PPC keywords, and coupon-site restrictions.' }
)
$Checklist = @(
    'Commission tier table and net-revenue payout rules.',
    'Affiliate Terms & Conditions addendum covering brand-bidding and coupon-extension bans.',
    'Partner onboarding kit and initial 30-partner outreach list.',
    'Quarterly affiliate incrementality and fraud audit checklist.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Launching and Governing a Fraud-Safe Affiliate Partner Program'
            Category = 'Growth, Paid Ads & CRO'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
