<#
.SYNOPSIS
PowerShell runner for standalone skill repository rtl-packaging-cost-damage-opt.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/rtl-packaging-cost-damage-opt'
)

$ErrorActionPreference = 'Stop'
$SkillId = '216'
$SkillSlug = 'rtl-packaging-cost-damage-opt'
$RepoUrl = 'https://github.com/vbc-official/rtl-packaging-cost-damage-opt.git'

$RequiredInputs = @(
    @{ Field = 'Cơ cấu đơn hàng theo kích thước'; Detail = 'Phân bổ % số lượng sản phẩm/đơn hàng theo kích thước nhỏ, vừa, lớn và tính chất (dễ vỡ, chất lỏng, quần áo, đồ điện tử).' },
    @{ Field = 'Danh mục & Giá vật tư hiện tại'; Detail = 'Các size hộp carton (3 lớp/5 lớp), túi gói hàng PE, cuộn xốp nổ, mút xốp, băng keo, túi khí và đơn giá nhập.' },
    @{ Field = 'Dữ liệu đơn hư hỏng & Cước vượt cân'; Detail = 'Danh sách đơn bị hoàn/khiếu nại do vỡ hỏng khi vận chuyển và các đơn bị phạt vượt cân/kích thước quy đổi.' },
    @{ Field = 'Quy chuẩn ĐVVC'; Detail = 'Hệ số chia DIM Weight của các hãng vận chuyển đang dùng (thường là 5000 hoặc 6000).' }
)
$Checklist = @(
    'Ma trận quy cách đóng gói chuẩn (Packaging Standard Matrix) cho 3 cấp độ hàng hóa kèm hình ảnh minh họa.',
    'Danh mục bộ 4-6 kích thước hộp/túi chuẩn tối ưu theo cước DIM Weight.',
    'Bảng định mức tiêu hao vật tư (BOM) và chi phí đóng gói mục tiêu trên mỗi đơn hàng.',
    'Checklist kiểm tra Drop Test và tiêu chuẩn đóng gói đạt điều kiện bảo hiểm của ĐVVC.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Tối ưu chi phí vật tư đóng gói và giảm tỷ lệ hư hỏng khi vận chuyển'
            Category = 'Bán lẻ, POS, Kho vận & Chuỗi cung ứng'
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
