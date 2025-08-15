#!/bin/bash
target=${1:-http://localhost:3000}
while true
do
    for in in $(seq 100)
    do
        curl $target > /dev/null
    done

    wait
done