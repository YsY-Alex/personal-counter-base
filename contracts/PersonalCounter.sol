// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract PersonalCounter {
    mapping(address => uint256) private counts;

    event Incremented(address indexed user, uint256 newCount);

    function increment() external {
        counts[msg.sender] += 1;
        emit Incremented(msg.sender, counts[msg.sender]);
    }

    function getCount(address user) external view returns (uint256) {
        return counts[user];
    }

    function getMyCount() external view returns (uint256) {
        return counts[msg.sender];
    }
}
