#!/bin/bash
# tools/lvcam.sh NAME: live-server screenshot from the current game camera (mid-cutscene shots)
cd /home/claude/PLEDGE; c=$(tools/lv eval 'const d=new THREE.Vector3();cam.getWorldDirection(d);[...cam.position.toArray(),...cam.position.clone().addScaledVector(d,10).toArray()].map(v=>v.toFixed(2)).join(",")' | tr -d '"'); tools/lv shot $1 $c
