# check-auth-imports.ps1
# PowerShell script to find remaining authentication imports (Windows)

Write-Host "Checking for remaining authentication imports..." -ForegroundColor Cyan
Write-Host ""

$Found = 0

# Function to search for patterns
function Check-Pattern {
    param(
        [string]$Pattern,
        [string]$Description
    )

    Write-Host "Checking for: $Description" -ForegroundColor Yellow

    $Results = Get-ChildItem -Path .\src -Recurse -Include *.ts,*.tsx,*.js,*.jsx -ErrorAction SilentlyContinue |
               Select-String -Pattern $Pattern -List

    if ($Results) {
        Write-Host "FOUND in:" -ForegroundColor Red
        foreach ($Result in $Results) {
            Write-Host "   $($Result.Path):$($Result.LineNumber)" -ForegroundColor Red
        }
        $script:Found++
        Write-Host ""
    } else {
        Write-Host "None found - OK" -ForegroundColor Green
        Write-Host ""
    }
}

# Check for various auth-related imports
Check-Pattern "next-auth" "next-auth imports"
Check-Pattern "getServerSession" "getServerSession usage"
Check-Pattern "useSession" "useSession hook"
Check-Pattern "(signIn|signOut)" "signIn/signOut functions"
Check-Pattern "@auth/prisma-adapter" "Prisma adapter imports"
Check-Pattern "bcryptjs" "bcrypt imports"
Check-Pattern "authOptions" "auth config references"

# Summary
Write-Host "============================================" -ForegroundColor Cyan
if ($Found -eq 0) {
    Write-Host "SUCCESS! No authentication imports found!" -ForegroundColor Green
    Write-Host "Your codebase is clean." -ForegroundColor Green
} else {
    Write-Host "WARNING: Found authentication code in $Found location(s)" -ForegroundColor Yellow
    Write-Host "Review and remove the imports shown above." -ForegroundColor Yellow
}
Write-Host "============================================" -ForegroundColor Cyan