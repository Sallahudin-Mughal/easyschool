$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType=WindowsRuntime]
$null = [Windows.Media.Editing.MediaClip, Windows.Media.Editing, ContentType=WindowsRuntime]
$null = [Windows.Storage.Streams.IRandomAccessStreamWithContentType, Windows.Storage.Streams, ContentType=WindowsRuntime]
$null = [Windows.Media.Editing.VideoFramePrecision, Windows.Media.Editing, ContentType=WindowsRuntime]
$asTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.IsGenericMethod -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' } | Select-Object -First 1)
function Await-WinRT($operation, $resultType) {
  $task = $asTask.MakeGenericMethod($resultType).Invoke($null, @($operation))
  $task.Wait()
  return $task.Result
}
$file = Await-WinRT ([Windows.Storage.StorageFile]::GetFileFromPathAsync('C:\Users\DELL\Videos\Screen Recordings\Screen Recording 2026-09-23 105232.mp4')) ([Windows.Storage.StorageFile])
$clip = Await-WinRT ([Windows.Media.Editing.MediaClip]::CreateFromFileAsync($file)) ([Windows.Media.Editing.MediaClip])
$null = [Windows.Media.Editing.MediaComposition, Windows.Media.Editing, ContentType=WindowsRuntime]
$composition = New-Object Windows.Media.Editing.MediaComposition
$thumbnailType = [Windows.Media.Editing.MediaComposition].GetMethod('GetThumbnailAsync').ReturnType.GetGenericArguments()[0]
[System.Collections.Generic.ICollection[Windows.Media.Editing.MediaClip]].GetMethod('Add').Invoke($composition.Clips, @($clip))
Write-Output ('DurationSeconds: ' + $clip.OriginalDuration.TotalSeconds)
$output = 'E:\school-website\easy-school\video-review'
[IO.Directory]::CreateDirectory($output) | Out-Null
for ($seconds=0; $seconds -lt $clip.OriginalDuration.TotalSeconds; $seconds+=2) {
  if ((Test-Path (Join-Path $output ('frame-{0:D4}.jpg' -f $seconds))) -and (Get-Item (Join-Path $output ('frame-{0:D4}.jpg' -f $seconds))).Length -gt 0) { continue }
  $thumbnail = Await-WinRT ($composition.GetThumbnailAsync([TimeSpan]::FromSeconds($seconds), 1280, 720, [Windows.Media.Editing.VideoFramePrecision]::NearestFrame)) $thumbnailType
  $inputStream = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($thumbnail)
  $target = [IO.File]::Create((Join-Path $output ('frame-{0:D4}.jpg' -f $seconds)))
  $inputStream.CopyTo($target)
  $target.Dispose()
  $inputStream.Dispose()
  Write-Output ('Frame: ' + $seconds)
}
