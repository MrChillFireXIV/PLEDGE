#!/bin/bash
# one at a time; a real LAZ starts with "LASF"; the server sometimes answers with a short "please wait" HTML page instead: drop it and retry
B=https://rockyweb.usgs.gov/vdelivery/Datasets/Staged/Elevation/LPC/Projects/OH_Statewide_Phase3_2021_B21/OH_StatewideP3_6_B21/LAZ/USGS_LPC_OH_Statewide_Phase3_2021_B21_
declare -A SZ=([BS13930416]=30182468 [BS13930417]=34086346 [BS13930418]=39719155 [BS13930420]=41629258 [BS13930421]=31579992 [BS13950416]=31027581 [BS13950417]=29099381 [BS13950418]=27489556 [BS13950420]=36298811 [BS13950421]=31830092 [BS13960416]=28308072 [BS13960417]=22312578 [BS13960418]=24353789 [BS13960420]=32214623 [BS13960421]=34180800 [BS13970416]=17428917 [BS13970417]=16433281 [BS13970418]=16912382 [BS13970420]=18506824 [BS13970421]=19793760 [BS13980415]=28545458 [BS13980416]=24614604 [BS13980417]=25648377 [BS13980418]=24461608 [BS13980420]=21815977 [BS13980421]=22625791)
for t in BS13950417 BS13960417 BS13970418 BS13970420 BS13950416 BS13960416 BS13970416 BS13970417 BS13930417 BS13930418 BS13930420 BS13930416 BS13950418 BS13950420 BS13960418 BS13960420 BS13980417 BS13980418 BS13980420 BS13930421 BS13950421 BS13960421 BS13970421 BS13980415 BS13980416 BS13980421; do
  f=$t.laz; want=${SZ[$t]}
  for try in $(seq 1 40); do
    if [ -f $f ] && [ "$(head -c4 $f)" != "LASF" ]; then rm -f $f; fi
    have=$(stat -c%s $f 2>/dev/null || echo 0)
    [ "$have" = "$want" ] && break
    curl -sS -C - -o $f --max-time 900 ${B}$f 2>>err.log
    if [ "$(head -c4 $f 2>/dev/null)" != "LASF" ]; then rm -f $f; sleep $((5 + try*3)); fi
  done
  have=$(stat -c%s $f 2>/dev/null || echo 0)
  if [ "$have" = "$want" ]; then echo "OK $t $have"; else echo "FAIL $t $have/$want"; fi
done
echo ALLDONE
