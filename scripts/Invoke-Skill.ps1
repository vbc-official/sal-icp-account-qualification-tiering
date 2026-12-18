<#
.SYNOPSIS
PowerShell runner for standalone skill repository sal-icp-account-qualification-tiering.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sal-icp-account-qualification-tiering'
)

$ErrorActionPreference = 'Stop'
$SkillId = '351'
$SkillSlug = 'sal-icp-account-qualification-tiering'
$RepoUrl = 'https://github.com/vbc-official/sal-icp-account-qualification-tiering.git'

$RequiredInputs = @(
    @{ Field = 'Historical CRM & Billing Cohort'; Detail = '12-24 months of closed-won, closed-lost, NRR, and churn data by segment.' },
    @{ Field = 'Firmographic Attributes'; Detail = 'Employee headcount, ARR/revenue band, industry verticals, and geographic regions.' },
    @{ Field = 'Technographic & Trigger Signals'; Detail = 'Required tech stack integrations, compliance mandates, and hiring or funding events.' },
    @{ Field = 'Unit Economics Targets'; Detail = 'Target ACV, acceptable CAC payback period, and minimum gross margin threshold.' }
)
$Checklist = @(
    'One-page ICP & Anti-ICP specification sheet signed off by Sales, Marketing, and CS.',
    'Weighted 100-point account scoring rubric with Tier 1, Tier 2, and Tier 3 thresholds.',
    'CRM field mapping and automated disqualification/routing rules.',
    'Quarterly ICP cohort review scorecard tracking win rate and NRR by tier.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Defining Ideal Customer Profiles (ICP) and Account Tiering Rules'
            Category = 'Sales, CRM & Customer Success'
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
